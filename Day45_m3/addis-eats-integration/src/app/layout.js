export const metadata = {
  title: {
    default: "Addis Eats",
    template: "%s | Addis Eats",
  },
  description: "Order delicious food from Addis Eats.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header>
          <nav>
            <a href="/">Addis Eats</a> <a href="/menu">Menu</a>{" "}
            <a href="/cart">Cart</a>
          </nav>
        </header>

        <main>{children}</main>
      </body>
    </html>
  );
}
