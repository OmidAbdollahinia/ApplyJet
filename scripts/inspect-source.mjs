#!/usr/bin/env node

const MAX_SAMPLE_BYTES = 5 * 1024 * 1024;
const APPROVAL_BYTES = 50 * 1024 * 1024;

const args = process.argv.slice(2);
const url = args.find((arg) => !arg.startsWith("--"));
const sampleArg = args.find((arg) => arg.startsWith("--sample-bytes="));
const requestedSample = sampleArg ? Number.parseInt(sampleArg.split("=")[1] ?? "0", 10) : 0;

if (!url) {
  console.error("Usage: npm run source:inspect -- <url> [--sample-bytes=N]");
  process.exitCode = 1;
} else if (!/^https:\/\//i.test(url)) {
  console.error("Only HTTPS sources are accepted.");
  process.exitCode = 1;
} else if (!Number.isFinite(requestedSample) || requestedSample < 0 || requestedSample > MAX_SAMPLE_BYTES) {
  console.error(`Sample must be between 0 and ${MAX_SAMPLE_BYTES} bytes.`);
  process.exitCode = 1;
} else {
  const headers = { "user-agent": "ApplyJet-Source-Inspector/0.1 (+metadata-only)" };
  let response = await fetch(url, { method: "HEAD", headers, redirect: "follow" });
  let usedRangeProbe = false;
  if (!response.ok || !response.headers.get("content-length")) {
    response = await fetch(url, { method: "GET", headers: { ...headers, range: "bytes=0-0" }, redirect: "follow" });
    usedRangeProbe = true;
    await response.body?.cancel();
  }
  const contentRangeTotal = response.headers.get("content-range")?.match(/\/(\d+)$/)?.[1];
  const reportedLength = usedRangeProbe && response.status === 206
    ? contentRangeTotal
    : response.headers.get("content-length");
  const length = Number.parseInt(reportedLength ?? "", 10);
  const result = {
    inspectedUrl: url,
    finalUrl: response.url,
    status: response.status,
    contentType: response.headers.get("content-type"),
    contentLength: Number.isFinite(length) ? length : null,
    etag: response.headers.get("etag"),
    lastModified: response.headers.get("last-modified"),
    acceptsRanges: response.headers.get("accept-ranges"),
    usedRangeProbe,
    approvalRequired: Number.isFinite(length) ? length > APPROVAL_BYTES : true,
    sampleDownloaded: false,
    inspectedAt: new Date().toISOString(),
  };
  console.log(JSON.stringify(result, null, 2));

  if (requestedSample > 0) {
    if (!response.headers.get("accept-ranges") && response.status !== 206) {
      console.error("Server does not advertise byte ranges; refusing a sample transfer.");
      process.exitCode = 2;
    } else {
      const sample = await fetch(response.url, { headers: { ...headers, range: `bytes=0-${requestedSample - 1}` } });
      const sampleLength = Number.parseInt(sample.headers.get("content-length") ?? "", 10);
      if (sample.status !== 206 && Number.isFinite(sampleLength) && sampleLength > requestedSample) {
        await sample.body?.cancel();
        throw new Error("Server ignored the sample range; refusing the full response.");
      }
      if (!sample.body) throw new Error("Sample response had no readable body.");
      const reader = sample.body.getReader();
      let transferred = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        transferred += value.byteLength;
        if (transferred > requestedSample || transferred > MAX_SAMPLE_BYTES) {
          await reader.cancel();
          throw new Error("Source exceeded the requested sample byte cap.");
        }
      }
      console.error(`Sample validation transferred ${transferred} bytes; content was not written to disk.`);
    }
  }
}
