import Link from "next/link";

export default function NotFound(){
 return <main className="not-found"><div><p className="eyebrow" style={{justifyContent:"center"}}>404 / Page Not Found</p><h1>Back to familiar ground.</h1><Link href="/" className="button button-dark">Return Home <span>↗</span></Link></div></main>
}
