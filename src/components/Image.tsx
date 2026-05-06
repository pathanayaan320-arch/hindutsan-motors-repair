import React, { useState, forwardRef } from 'react';
import { FALLBACK_IMAGE } from '../lib/utils';
import { cn } from '../lib/utils';

interface ImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  containerClassName?: string;
}

const Image = forwardRef<HTMLImageElement, ImageProps>(
  ({ src, fallbackSrc = FALLBACK_IMAGE, className, containerClassName, alt, ...props }, ref) => {
    const [imgSrc, setImgSrc] = useState(src);
    const [error, setError] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // Update internal state if the src prop changes
    React.useEffect(() => {
      setImgSrc(src);
      setError(false);
      setIsLoading(true);
    }, [src]);

    const handleError = () => {
      if (!error) {
        setImgSrc(fallbackSrc);
        setError(true);
      }
      setIsLoading(false);
    };

    const handleLoad = () => {
      setIsLoading(false);
    };

    return (
      <div className={cn("relative overflow-hidden bg-white/5", containerClassName)}>
        {isLoading && (
          <div className="absolute inset-0 z-10 animate-pulse bg-white/10 flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-brand/20 border-t-brand rounded-full animate-spin" />
          </div>
        )}
        <img
          ref={ref}
          src={imgSrc}
          alt={alt}
          onLoad={handleLoad}
          onError={handleError}
          referrerPolicy="no-referrer"
          className={cn(
            "w-full h-full object-cover transition-all duration-300",
            isLoading ? "opacity-0" : "opacity-100",
            className
          )}
          {...props}
        />
      </div>
    );
  }
);

Image.displayName = 'Image';

export default Image;
