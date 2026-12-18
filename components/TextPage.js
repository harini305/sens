import { Header, Footer } from './Chrome';

export default function TextPage({ title, children }) {
  return (
    <>
      <Header home={false} />
      <main className="tp">
        <article className="tp-in">
          <h1>{title}</h1>
          {children}
        </article>
      </main>
      <Footer />
    </>
  );
}
