
"use client";

import React, { useRef, useEffect, useState } from "react";
import { useScroll, useTransform, motion } from "framer-motion";

interface ImageSequenceProps {
    progress: number; // 0 to 1
}

export default function ImageSequence({ progress }: ImageSequenceProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(false);

    const frameCount = 203; // Total frames from 1 to 203

    // Preload images
    useEffect(() => {
        const loadImages = async () => {
            const loadedImages: HTMLImageElement[] = [];
            const promises: Promise<void>[] = [];

            for (let i = 1; i <= frameCount; i++) {
                const promise = new Promise<void>((resolve) => {
                    const img = new Image();
                    const frameIndex = i.toString().padStart(3, "0");
                    img.src = `/frames/ezgif-frame-${frameIndex}.jpg`;
                    img.onload = () => {
                        loadedImages[i - 1] = img;
                        resolve();
                    };
                    img.onerror = () => {
                        console.error(`Failed to load frame ${i}`);
                        resolve(); // Resolve anyway to continue
                    };
                });
                promises.push(promise);
            }

            await Promise.all(promises);
            setImages(loadedImages);
            setLoaded(true);
        };

        loadImages();
    }, []);

    // Draw frame based on progress
    useEffect(() => {
        if (!canvasRef.current || !loaded || images.length === 0) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Calculate current frame
        // Clamp between 0 and frameCount - 1
        const frameIndex = Math.min(
            frameCount - 1,
            Math.floor(progress * frameCount)
        );

        const img = images[frameIndex];

        if (img) {
            // Draw image tailored to 'cover' logic
            // We want to maintain aspect ratio and fill the screen
            const canvasWidth = canvas.width;
            const canvasHeight = canvas.height;
            const imgWidth = img.width;
            const imgHeight = img.height;

            const scale = Math.max(canvasWidth / imgWidth, canvasHeight / imgHeight);
            const x = (canvasWidth / 2) - (imgWidth / 2) * scale;
            const y = (canvasHeight / 2) - (imgHeight / 2) * scale;

            ctx.clearRect(0, 0, canvasWidth, canvasHeight);
            ctx.drawImage(img, x, y, imgWidth * scale, imgHeight * scale);
        }
    }, [progress, loaded, images]);

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize(); // Init

        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="fixed top-0 left-0 w-full h-full z-0 bg-transparent">
            <canvas
                ref={canvasRef}
                className="w-full h-full object-cover"
            />
            {!loaded && (
                <div className="absolute inset-0 flex items-center justify-center text-white/20">
                    Loading...
                </div>
            )}
        </div>
    );
}
