"use client";

import { useEffect, useRef } from "react"

export default function Hero() {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = videoRef.current;
        if (video) {
            video.playbackRate = 2;
        }
    }, []);

    return (
        <section id="hero">
            <div>
                <h1>Macbook Pro</h1>
                <img src="title.png" alt="Macbook Pro" />
            </div>

            <video ref={videoRef} src="/videos/hero.mp4" autoPlay muted playsInline />

            <button>Buy</button>

            <p>From $1,599 or $133/mo for 12 months</p>
        </section>
    )
}