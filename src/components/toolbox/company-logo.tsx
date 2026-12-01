import logo from "./ajm-logo.png";

export function CompanyMark({ width = 72 }: { width?: number }) {
  return <img src={logo} alt="" width={width} style={{ width, height: "auto", display: "block" }} />;
}

export function CompanyLogo({ width = 200 }: { width?: number }) {
  return (
    <img
      src={logo}
      alt="A. Jacob Masonry Construction"
      width={width}
      style={{ width, height: "auto", display: "block" }}
    />
  );
}
