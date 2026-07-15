import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { NotFoundPage } from "@/components/not-found-page";

const usePathname = vi.fn();

vi.mock("next/navigation", () => ({ usePathname: () => usePathname() }));

afterEach(() => cleanup());

describe("responsive and RTL contract", () => {
  it.each([
    ["/en/missing", "ltr", "That route is not in the application plan.", "Return home", "/en"],
    ["/fa/missing", "rtl", "این مسیر در طرح محصول وجود ندارد.", "بازگشت به خانه", "/fa"],
  ])("renders a locale-aware 404 for %s", (pathname, direction, heading, linkName, href) => {
    usePathname.mockReturnValue(pathname);
    render(<NotFoundPage />);

    const main = screen.getByRole("main");
    expect(main.getAttribute("dir")).toBe(direction);
    expect(screen.getByRole("heading", { name: heading })).toBeTruthy();
    expect(screen.getByRole("link", { name: linkName }).getAttribute("href")).toBe(href);
  });
});
