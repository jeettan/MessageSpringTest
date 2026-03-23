import localFont from "next/font/local";

const myFont = localFont({
  src: "../../public/fonts/Darkline.ttf",
  weight: "400",
});

export default function Header() {
  return (
    <header
      className={`${myFont.className}`}
      style={{
        fontSize: "42px",
        paddingLeft: "135px",
        paddingTop: "23px",
        paddingBottom: "10px",
        backgroundColor: "white",
      }}
    >
      Sport News
    </header>
  );
}
