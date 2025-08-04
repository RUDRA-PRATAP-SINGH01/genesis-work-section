// import React, { useRef, useEffect } from "react";

// const WorkItem = ({ className, caption, site, src, index, total }) => {
//   const videoRef = useRef(null);
//   const workRef = useRef(null);

//   // Generate random key
//   const key =
//     Math.random().toString(36).slice(2, 6) + "-" + index + "/" + total;

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             videoRef.current?.play();
//             workRef.current?.classList.add("is-inview");
//           } else {
//             videoRef.current?.pause();
//             workRef.current?.classList.remove("is-inview");
//           }
//         });
//       },
//       { threshold: 0.5 }
//     );

//     if (videoRef.current) {
//       observer.observe(videoRef.current);
//     }

//     return () => {
//       if (videoRef.current) {
//         observer.unobserve(videoRef.current);
//       }
//     };
//   }, []);

//   return (
//     <div
//       ref={workRef}
//       className={`${className} absolute top-1/2 left-1/2 z-20 will-change-transform`}
//       style={{ transformStyle: "preserve-3d" }}
//     >
//       <div className="m-0 p-0">
//         <a
//           href={site}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="block no-underline"
//         >
//           <video
//             ref={videoRef}
//             className="block max-w-[50vw] max-h-[50vh] md:max-w-[80vw] md:max-h-[80vh]"
//             loop
//             muted
//             playsInline
//             width="1082"
//             height="636"
//           >
//             <source src={src} type="video/mp4" />
//           </video>

//           <div
//             className="flex flex-row justify-between items-center p-2 text-primary text-right uppercase"
//             style={{
//               fontFamily: "var(--font-fraktion)",
//               fontSize: "11px",
//               fontWeight: 700,
//               letterSpacing: "0.15em",
//               lineHeight: 1,
//             }}
//           >
//             <div className="caption-text">{caption}</div>
//             <div className="caption-key">#{key}</div>
//           </div>
//         </a>
//       </div>
//     </div>
//   );
// };

// export default WorkItem;

import React, { useRef, useEffect, useState } from 'react';

const WorkItem = ({ className, caption, site, src, index, total }) => {
  const videoRef = useRef(null);
  const workRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  
  // Generate random key
  const key = Math.random().toString(36).slice(2, 6) + '-' + index + '/' + total;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Only try to play if not already playing
            if (!isPlaying && videoRef.current?.paused) {
              const playPromise = videoRef.current?.play();
              
              if (playPromise !== undefined) {
                playPromise
                  .then(() => {
                    setIsPlaying(true);
                    workRef.current?.classList.add('is-inview');
                  })
                  .catch(error => {
                    console.log('Playback prevented:', error);
                  });
              }
            }
          } else {
            if (isPlaying) {
              videoRef.current?.pause();
              setIsPlaying(false);
              workRef.current?.classList.remove('is-inview');
            }
          }
        });
      },
      { threshold: 0.5 }
    );

    if (videoRef.current) {
      observer.observe(videoRef.current);
    }

    return () => {
      if (videoRef.current) {
        observer.unobserve(videoRef.current);
      }
    };
  }, [isPlaying]);

  return (
    <div 
      ref={workRef}
      className={`${className} absolute top-1/2 left-1/2 z-20 will-change-transform`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="m-0 p-0">
        <a 
          href={site} 
          target="_blank" 
          rel="noopener noreferrer"
          className="block no-underline"
        >
          <video
            ref={videoRef}
            className="block max-w-[50vw] max-h-[50vh] md:max-w-[80vw] md:max-h-[80vh]"
            loop
            muted
            playsInline
            width="1082"
            height="636"
          >
            <source src={src} type="video/mp4" />
          </video>

          <div className="flex flex-row justify-between items-center p-2 text-primary text-right uppercase"
            style={{
              fontFamily: 'var(--font-fraktion)',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.15em',
              lineHeight: 1
            }}
          >
            <div className="caption-text">{caption}</div>
            <div className="caption-key">#{key}</div>
          </div>
        </a>
      </div>
    </div>
  );
};

export default WorkItem;