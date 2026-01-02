import { render, screen } from "@testing-library/react";
import MetricsChart from "../components/MetricsChart";
import "@testing-library/jest-dom";

const mockData = [
  { timestamp: "2024-01-01T00:00:00Z", value: 50 },
  { timestamp: "2024-01-01T01:00:00Z", value: 100 },
];

describe("MetricsChart", () => {
  it("renders the performance metrics title", () => {
    render(<MetricsChart data={mockData} />);
    expect(screen.getByText("Performance Metrics")).toBeInTheDocument();
  });

  it("renders the live indicator", () => {
    render(<MetricsChart data={mockData} />);
    expect(screen.getByText("Live")).toBeInTheDocument();
  });

  it("renders SVG elements", () => {
    const { container } = render(<MetricsChart data={mockData} />);
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
  });
});
