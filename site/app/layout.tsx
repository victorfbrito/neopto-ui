import { ReactNode } from "react";
import { Footer, Layout, Navbar } from 'nextra-theme-docs'
import { Head } from 'nextra/components'
import Image from 'next/image';
import { getPageMap } from 'nextra/page-map'
import "./globals.css";        // includes nextra-theme-docs/style.css
import "nextra-theme-docs/style.css";
import "@neopto/ui/style.css";
import { poppins, roboto } from "./fonts";

export const metadata = {
  // Define your metadata here
  // For more information on metadata API, see: https://nextjs.org/docs/app/building-your-application/optimizing/metadata
}
 
const navbar = (
  <Navbar
    logo={
            <Image src={'/assets/logos/logo-neopto-light.svg'} alt='neoPTO logo' width={120} height={40} />}
    // ... Your additional navbar options
  />
)
const footer = <Footer>MIT {new Date().getFullYear()} © NeoPTO UI.</Footer>

export default async function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      // Not required, but good for SEO
      lang="en"
      // Required to be set
      dir="ltr"
      // Suggested by `next-themes` package https://github.com/pacocoursey/next-themes#with-app
      suppressHydrationWarning
      className={`${poppins.variable} ${roboto.variable}`}
    >
      <Head
      // ... Your additional head options
      >
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@24..48,100..700,0..1,-50..200"
        />

        {/* Your additional tags should be passed as `children` of `<Head>` element */}
      </Head>
      <body className="neo-root">
        <Layout
          navbar={navbar}
          pageMap={await getPageMap()}
          docsRepositoryBase="https://github.com/shuding/nextra/tree/main/docs"
          footer={footer}
          // ... Your additional layout options
        >
          {children}
        </Layout>
      </body>
    </html>
  )
}
