import React from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';

const CrescentApp = dynamic(() => import('@/components/crescent/app'), { ssr: false });

export default function CrescentOnePage() {
  const fitRef = React.useRef(null);

  React.useEffect(() => {
    function fitPhone() {
      const fit = fitRef.current;
      if (!fit) return;
      const s = Math.min(1, (window.innerWidth - 32) / 402, (window.innerHeight - 32) / 874);
      fit.style.transform = 'scale(' + s + ')';
    }
    fitPhone();
    window.addEventListener('resize', fitPhone);
    return () => window.removeEventListener('resize', fitPhone);
  }, []);

  return (
    <>
      <Head>
        <title>Crescent One</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Cormorant:ital,wght@0,400;0,600;0,700;1,400&family=Amiri:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet" />
      </Head>
      <style>{`
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        html,body{height:100%;overflow:hidden}
        body{background:radial-gradient(1200px 800px at 50% -10%,#3a3631,#211e1a 60%,#15130f)}
        #__next{height:100%}
        #stage{
          position:fixed;inset:0;
          display:flex;align-items:center;justify-content:center;
        }
        #fit{
          transform-origin:center center;
          transition:transform .15s;
        }
      `}</style>
      <div id="stage">
        <div id="fit" ref={fitRef} style={{ background: 'red' }}>
          <CrescentApp />
        </div>
      </div>
    </>
  );
}
