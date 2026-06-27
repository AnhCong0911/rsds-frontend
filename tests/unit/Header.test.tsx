import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { Header } from "@/components/Header";

describe("Header", () => {
  it("renders brand name", () => {
    const html = renderToStaticMarkup(<Header />);
    expect(html).toContain("RSDS");
  });
});
