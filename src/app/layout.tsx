import React from "react";
import "./globals.css";
import Link from "next/link";
import styles from "./layout.module.css";
interface RootLayoutProps {
  children: React.ReactNode;
}
function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="ko">
      <body>
        <div className={styles.container}>
          <header>
            <Link href={"/"}>👕 Shopping Mall 👔</Link>
          </header>
          <header>상단</header>
          <main>{children}</main>
          <footer>하단</footer>
        </div>
      </body>
    </html>
  );
}

export default RootLayout;
