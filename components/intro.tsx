import Image from 'next/image'

// Opening screen: the TRM logo grows in on a white screen while a thin red line fills, then the
// screen fades away (about 2 s). Shown once per visit: the inline script hides it straight away
// when it has already been seen in this browser tab, before anything is painted.
// It is pure CSS, so it also disappears on its own if JavaScript is off.
const seenScript = `try{var k='trm-intro';if(sessionStorage.getItem(k)){document.getElementById('intro').style.display='none'}else{sessionStorage.setItem(k,'1')}}catch(e){}`

export function Intro() {
  return (
    <>
      <div id="intro" className="intro" aria-hidden="true" suppressHydrationWarning>
        <div className="intro-inner">
          <Image className="intro-logo" src="/logo-red.png" alt="" width={112} height={118} preload />
          <span className="intro-name">
            <strong>Technique Résistances</strong>
            <small>Maroc</small>
          </span>
          <i className="intro-line" />
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: seenScript }} />
    </>
  )
}
