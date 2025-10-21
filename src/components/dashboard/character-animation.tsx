
"use client";

import Image from 'next/image';

export default function CharacterAnimation() {
    return (
        <div className="relative w-full max-w-xs mx-auto aspect-square">
            <div className="absolute inset-0 flex items-center justify-center">
                {/* Placeholder for an animated character */}
                <div className="w-full h-full rounded-full bg-primary/10 animate-pulse"></div>
            </div>
             <div className="absolute inset-0 flex items-center justify-center">
                 {/* You can replace this with an actual illustration or SVG animation */}
                <Image 
                    src="/placeholder-character.svg"
                    alt="Farming assistant character"
                    width={300}
                    height={300}
                    className="object-contain"
                />
            </div>
        </div>
    );
}
