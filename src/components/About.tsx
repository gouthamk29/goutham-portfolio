import './../styles/about.css';


export function About(){
  return <main className='about-wrapper' id='about'>
    <div>
      <h1>About Me</h1>
      <p>Hi, I'm Goutham and  i love building things on internet</p>
      <p>I’m a web developer who genuinely enjoys building stuff. From small features to full-stack applications, I love taking ideas and making them real on the web. I’m curious, hands-on, and always excited to learn new tools and improve my craft.</p>
    </div>

    <div>
      <h2>Skills</h2>
      <ul>
        <li>
          <div className='skill-items'>
            <img src='./icons/css.svg'/>
            <span>css</span>
          </div>
        </li>
        <li>
          <div className="skill-items">
            <img src="./icons/next.svg" />
            <span>Next.js</span>
          </div>
        </li>
        <li>
          <div className="skill-items">
            <img src="./icons/git.svg" />
            <span>Git</span>
          </div>
        </li>
        <li>
          <div className="skill-items">
            <img src="./icons/java.svg" />
            <span>Java</span>
          </div>
        </li>
        <li>
          <div className="skill-items">
            <img src="./icons/javascript.svg" />
            <span>JavaScript</span>
          </div>
        </li>
        <li>
          <div className="skill-items">
            <img src="./icons/typescript.svg" />
            <span>TypeScript</span>
          </div>
        </li>
        <li>
          <div className="skill-items">
            <img src="./icons/react.svg" />
            <span>React</span>
          </div>
        </li>
        <li>
          <div className="skill-items">
            <img src="./icons/html.svg" />
            <span>HTML</span>
          </div>
        </li>
      </ul>
    </div>
  </main>
}