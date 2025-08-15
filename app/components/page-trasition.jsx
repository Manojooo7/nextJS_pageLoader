"use client"
import { Logo } from './logo'
import React, {useState, useEffect, useRef, useCallback} from 'react'
import {useRouter, usePathname} from "next/navigation"
import {gsap} from 'gsap'

export const PageTransition = ({children}) => {
    const router = useRouter();
    const pathName = usePathname();
    const overLayRef = useRef(null);
    const logoOverLayRef = useRef(null);
    const logoRef = useRef(null);
    const blockRef = useRef([]);
    const isTransitioning = useRef(false);

    // Memoize the route change handler
    const handleRouteChange = useCallback((e) => {
        e.preventDefault();
        const href = e.currentTarget.href;
        const url = new URL(href).pathname;
        
        if(url !== pathName && !isTransitioning.current) {
            isTransitioning.current = true;
            coverPage(url);
        }
    }, [pathName]);

    useEffect(() => {
        const createBlock = () => {
            if(!overLayRef.current) return;
            overLayRef.current.innerHTML = "";
            blockRef.current = [];

            for(let i = 0; i < 20; i++){
                const block = document.createElement('div');
                block.className = 'transition-block';
                overLayRef.current.appendChild(block);
                blockRef.current.push(block);
            }
        };

        // Initial setup
        createBlock();
        gsap.set(blockRef.current, {scaleX: 0, transformOrigin: "left"});

        if(logoRef.current){
            const path = logoRef.current.querySelector("path");
            if(path){
                const length = path.getTotalLength();
                // Initial state setup for the logo
                gsap.set(path, {
                    strokeDasharray: length,
                    strokeDashoffset: length,
                    fill: "transparent",
                    stroke: "#e3e4d8",
                });
            }
        }

        revelPage();

        // Add event listeners
        const links = document.querySelectorAll('a[href^="/"]');
        links.forEach(link => {
            link.addEventListener('click', handleRouteChange);
        });

        // Cleanup function
        return () => {
            links.forEach(link => {
                link.removeEventListener('click', handleRouteChange);
            });
            // Cleanup GSAP animations
            gsap.killTweensOf(blockRef.current);
            gsap.killTweensOf(logoRef.current?.querySelector("path"));
        };
    }, [handleRouteChange]);

    const coverPage = useCallback((url) => {
        const tl = gsap.timeline({
            onComplete: () => router.push(url)
        });

        const path = logoRef.current?.querySelector("path");
        const length = path?.getTotalLength() || 0;

        tl.to(blockRef.current, {
            scaleX: 1,
            duration: 0.4,
            stagger: 0.02,
            ease: "power2.out",
            transformOrigin: "left"
        })
        .set(logoOverLayRef.current, {opacity: 1}, "-=0.2")
        .set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
            fill: "transparent",
        }, "-=0.25")
        .to(path, {
            strokeDashoffset: 0,
            duration: 1.5,
            ease: "power2.inOut"
        }, "-=0.5")
        .to(path, {
            fill: "#e3e4d8",
            duration: 0.8,
            ease: "power2.out"
        }, "-=0.5")
        .to(logoOverLayRef.current, {
            opacity: 0,
            duration: 0.25,
            ease: "power2.out"
        });
    }, [router]);

    const revelPage = useCallback(() => {
        gsap.set(blockRef.current, {scaleX: 1, transformOrigin: "right"});

        gsap.to(blockRef.current, {
            scaleX: 0,
            duration: 0.4,
            stagger: 0.02,
            ease: "power2.out",
            transformOrigin: "right",
            onComplete: () => {
                isTransitioning.current = false;
            }
        });
    }, []);

    return (
        <>
            <div ref={overLayRef} className="transition-overlay"></div>
            <div ref={logoOverLayRef} className="logo-overlay">
                <div className="logo-container">
                    <Logo ref={logoRef}/>
                </div>
            </div>
            {children}
        </>
    );
}
