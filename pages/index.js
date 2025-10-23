import Link from 'next/link'

export default function Home() {
  return (
    <main style={{fontFamily: 'sans-serif', padding: 24}}>
      <h1>Welcome</h1>
      <p>This is home page.</p>
      <p>
        <Link href="/contact"><a style={{color: '#0366d6'}}>Go to Contact Form</a></Link>
      </p>
    </main>
  );
}
