import ProfileCard from "./ProfileCard";

export default function App() {
  return (
    <main className="page-shell">
      <div className="ambient ambient--one" />
      <div className="ambient ambient--two" />
      <section className="demo" aria-labelledby="page-title">
        <div className="eyebrow"><span className="eyebrow-dot" /> REACT COMPONENT</div>
        <h1 id="page-title">A little introduction.</h1>
        <p className="intro">A simple profile card, built with React and TypeScript.</p>
        <ProfileCard name="Gerges Nabil" role="Programmer" />
        <div className="card-caption"><span className="caption-line" /> YOUR PROFILE AT A GLANCE</div>
        <footer>Built with <span>React</span> + <span>TypeScript</span></footer>
      </section>
    </main>
  );
}
