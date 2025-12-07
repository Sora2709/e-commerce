import React, { useState, useEffect } from 'react';

const Image = ({ src, alt, className, fallbackSrc = '/images/default-product.jpg', ...props }) => {
  const [imageSrc, setImageSrc] = useState('');
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!src) {
      setImageSrc(fallbackSrc);
      return;
    }

    // Ensure HTTPS for image URLs
    const ensureHttps = (url) => {
      if (!url) return '';
      if (url.startsWith('http://')) {
        return url.replace('http://', 'https://');
      }
      return url;
    };

    const secureSrc = ensureHttps(src);
    setImageSrc(secureSrc);
    setHasError(false);
  }, [src, fallbackSrc]);

  const handleError = () => {
    if (!hasError && imageSrc.startsWith('https://') && src.startsWith('http://')) {
      // Try with HTTP if HTTPS fails
      const httpSrc = src.replace('https://', 'http://');
      setImageSrc(httpSrc);
      setHasError(true);
    } else {
      // Use fallback image
      setImageSrc(fallbackSrc);
    }
  };

  return (
    <img
      src={imageSrc}
      alt={alt}
      className={className}
      onError={handleError}
      loading="lazy"
      {...props}
    />
  );
};

export default Image;