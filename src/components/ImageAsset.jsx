import React, { useState } from 'react';

const aspectRatios = {
  '16:9': '56.25%',
  '4:3': '75%',
  '1:1': '100%',
  '3:2': '66.67%',
  '21:9': '42.86%'
};

export default function ImageAsset({ 
  src, 
  alt, 
  aspect = '16:9', 
  priority = false,
  className = '',
  objectFit = 'cover'
}) {
  const [loadError, setLoadError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const paddingBottom = aspectRatios[aspect] || aspectRatios['16:9'];

  const handleError = () => {
    setLoadError(true);
  };

  const handleLoad = () => {
    setIsLoaded(true);
  };

  return (
    <div 
      className={`relative w-full overflow-hidden ${className}`}
      style={{ paddingBottom }}
    >
      {!loadError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          onError={handleError}
          onLoad={handleLoad}
          className={`absolute inset-0 w-full h-full transition-opacity duration-300 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ objectFit }}
          width="100%"
          height="100%"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
          <div className="text-gray-500 text-sm font-medium">Image</div>
        </div>
      )}
      
      {/* Loading skeleton */}
      {!isLoaded && !loadError && (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-700 to-gray-800 animate-pulse" />
      )}
    </div>
  );
}