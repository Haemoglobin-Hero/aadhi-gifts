import '../styles/globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
export const metadata={title:'Aadhi Luminous Gifts',description:'Thoughtful gifts, beautifully made.'};
export default function RootLayout({children}){return <html lang="en"><body><Header/>{children}<Footer/></body></html>}
