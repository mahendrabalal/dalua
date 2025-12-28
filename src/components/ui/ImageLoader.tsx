import React, { useState } from 'react';

interface ImageLoaderProps {
    src: string;
    alt: string;
    className?: string;
    onError?: () => void;
}

export const ImageLoader: React.FC<ImageLoaderProps> = ({ src, alt, className, onError }) => {
    const [imageSrc, setImageSrc] = useState(src);
    const [isLoading, setIsLoading] = useState(true);

    const handleError = () => {
        setIsLoading(false);
        // Try adding cache busting if image fails
        if (imageSrc === src) {
            const newUrl = src.includes('?') ? `${src}&t=${Date.now()}` : `${src}?t=${Date.now()}`;
            setImageSrc(newUrl);
        } else {
            onError?.();
        }
    };

    return (
        <img
            src={imageSrc}
            alt={alt}
            className={className}
            onLoad={() => setIsLoading(false)}
            onError={handleError}
        />
    );
};
