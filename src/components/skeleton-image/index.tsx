import React, {CSSProperties, useEffect, useRef, useState} from "react";
import Image, {ImageProps} from "next/image";

type Status = 'loading' | 'loaded' | 'error';

type SkeletonImageProps = ImageProps & {
    /** Extra class / style for the wrapper that shows the skeleton. */
    wrapperClassName?: string;
    wrapperStyle?: CSSProperties;
};

/**
 * next/image with a shimmering skeleton while the picture loads and a soft
 * branded placeholder if it fails, instead of an empty box or broken icon.
 * Works for both `fill` images and images with width/height.
 */
const SkeletonImage = ({
    wrapperClassName = '',
    wrapperStyle,
    onLoad,
    onError,
    style,
    ...imageProps
}: SkeletonImageProps) => {
    const [status, setStatus] = useState<Status>('loading');
    const imgRef = useRef<HTMLImageElement>(null);

    // On mount / when the source changes (e.g. carousel slides): reset, but
    // an image served from cache may already be done before onLoad attaches.
    useEffect(() => {
        const img = imgRef.current;
        if (!imageProps.src) {
            setStatus('error');
        } else if (img?.complete) {
            setStatus(img.naturalWidth > 0 ? 'loaded' : 'error');
        } else {
            setStatus('loading');
        }
    }, [imageProps.src]);

    const isFill = Boolean(imageProps.fill);
    const wrapper: CSSProperties = {
        ...(isFill ? {position: 'absolute', inset: 0} : {position: 'relative'}),
        // match the rounded shape of the image itself
        borderRadius: (style?.borderRadius as CSSProperties['borderRadius']) ?? undefined,
        ...wrapperStyle,
    };

    return (
        <span className={`skeleton-image is-${status} ${wrapperClassName}`.trim()} style={wrapper}>
            {imageProps.src ? (
                <Image
                    ref={imgRef}
                    {...imageProps}
                    style={style}
                    onLoad={(e) => {
                        setStatus('loaded');
                        onLoad?.(e);
                    }}
                    onError={(e) => {
                        setStatus('error');
                        onError?.(e);
                    }}
                />
            ) : null}
            {(status === 'error' || !imageProps.src) && (
                <span className="skeleton-image__fallback" aria-hidden="true"/>
            )}
        </span>
    );
};

export default SkeletonImage;
