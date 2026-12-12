import "./globals.css";
export const metadata = { title:"CineMap — an atlas of cinematic worlds", description:"Explore where films and television stories take place." };
export default function RootLayout({children}:{children:React.ReactNode}){
  return (<html lang="en"><head>
    <link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin=""/>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,700;1,500&family=Work+Sans:wght@400;500;600&display=swap" rel="stylesheet"/>
  </head><body>{children}</body></html>);
}
