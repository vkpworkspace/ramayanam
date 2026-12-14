import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SearchDialog } from "@/components/common/SearchDialog";
import { HeroSection } from "@/components/home/HeroSection";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { en } from "@/data/translations/en";
import { ml } from "@/data/translations/ml";

vi.mock("next/navigation", () => ({
  usePathname: () => "/ml",
}));

describe("UI components & bilingual rendering", () => {
  it("renders Header with required Malayalam terminology and navigation", () => {
    render(<Header locale="ml" t={ml} />);
    expect(screen.getAllByText("രാമായണം").length).toBeGreaterThan(0);
    expect(
      screen.getAllByText("Stories • Wisdom • Heritage").length,
    ).toBeGreaterThan(0);
    expect(screen.getByText("ഇതിഹാസ വ്യക്തിത്വങ്ങൾ")).toBeInTheDocument();
    expect(screen.queryByText("കഥാപാത്രങ്ങൾ")).not.toBeInTheDocument();
  });

  it("renders HeroSection with Kodanda bow, heading, and primary/secondary CTAs", () => {
    const { container } = render(<HeroSection locale="ml" t={ml} />);
    expect(screen.getByText("|| ഭാരതീയ ഇതിഹാസം ||")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "രാമായണം",
    );
    expect(screen.getByText("കഥകളിലേക്ക് കടക്കാം")).toBeInTheDocument();
    expect(screen.getByText("ഇതിഹാസ വ്യക്തിത്വങ്ങൾ")).toBeInTheDocument();
    expect(container.querySelectorAll("svg").length).toBeGreaterThan(0);
  });

  it("supports English rendering in HeroSection", () => {
    render(<HeroSection locale="en" t={en} />);
    expect(screen.getByText("Enter the Stories")).toBeInTheDocument();
    expect(screen.getByText("Epic Personalities")).toBeInTheDocument();
  });

  it("filters content interactively inside SearchDialog and handles empty/clear states", () => {
    const onClose = vi.fn();
    render(
      <SearchDialog
        locale="ml"
        isOpen={true}
        onClose={onClose}
        strings={ml.search}
      />,
    );

    const input = screen.getByRole("searchbox");
    fireEvent.change(input, { target: { value: "ശബരി" } });
    expect(screen.getByText("ശബരിയുടെ കാത്തിരിപ്പ്")).toBeInTheDocument();

    fireEvent.change(input, { target: { value: "notmatchinganything999" } });
    expect(screen.getByText(ml.search.emptyTitle)).toBeInTheDocument();

    fireEvent.click(screen.getByText(ml.search.clear));
    expect(screen.getByText(ml.search.initialPrompt)).toBeInTheDocument();
  });

  it("renders Footer with configured social links", () => {
    render(<Footer locale="ml" t={ml} />);
    expect(screen.getByRole("link", { name: "YouTube" })).toHaveAttribute(
      "href",
      "https://www.youtube.com/@ramayanam.malayalam",
    );
    expect(screen.getByRole("link", { name: "Facebook" })).toHaveAttribute(
      "href",
      "https://www.facebook.com/adhyathmikaramayanam/",
    );
    expect(screen.getByRole("link", { name: "Instagram" })).toHaveAttribute(
      "href",
      "https://www.instagram.com/ramayanam.malayalam/?hl=en",
    );
    expect(
      screen.queryByText(ml.footer.socialPlaceholderNote),
    ).not.toBeInTheDocument();
    expect(
      screen.getByText("ramayanam.malayalam@gmail.com"),
    ).toBeInTheDocument();
  });
});
