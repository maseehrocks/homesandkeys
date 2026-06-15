
import './globals.css'
export const metadata = {
 title: 'Homes & Keys',
 description: 'North Bangalore Properties'
}
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en"><body>{children}</body></html>
}
