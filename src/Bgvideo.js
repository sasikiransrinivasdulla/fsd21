import React from 'react';
import './bg.css';


export function Bgvideo() {
    return(
        <div>
            <video autoPlay loop muted className="bgvideo">
                <source src="/bgvideo.mp4" type="video/mp4"/>
            </video>
        </div>
          );
}   

export default Bgvideo;