import React from 'react';
import { IconCrown } from '@tabler/icons-react';
import type { RecipeUrls } from '../../types/recipe';

export interface RecipeInspirationProps {
    urls?: RecipeUrls;
    className?: string;
}

/**
 * Ensures an external URL is valid and uses an http or https protocol so it resolves safely in new tabs.
 */
function formatExternalUrl(url: string): string | null {
    const trimmed = url.trim();
    if (!trimmed) return null;
    const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    try {
        const parsed = new URL(candidate);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
            return null;
        }
        return parsed.toString();
    } catch {
        return null;
    }
}

export const RecipeInspiration: React.FC<RecipeInspirationProps> = ({
    urls,
    className = '',
}) => {
    if (!urls) return null;

    const label = urls.label?.trim();
    const video = urls.video?.trim();
    const website = urls.website?.trim();
    const videoUrl = video ? formatExternalUrl(video) : null;
    const websiteUrl = website ? formatExternalUrl(website) : null;

    const hasLinks = Boolean(videoUrl || websiteUrl);

    // Don't render anything if all sub-fields are empty or invalid
    if (!label && !hasLinks) {
        return null;
    }

    return (
        <div className={`flex items-center gap-1.5 text-sm sm:text-base text-muted-foreground ${className}`}>
            <IconCrown className="w-4 h-4 sm:w-5 sm:h-5 text-accent shrink-0" stroke={1.5} />
            <span className="leading-normal">
                Inspired by {label && <span className="font-medium text-foreground">{label}</span>}
                {hasLinks && (
                    <>
                        {label ? ' (' : '('}
                        {videoUrl && (
                            <a
                                href={videoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:underline underline-offset-2 font-medium"
                            >
                                video
                            </a>
                        )}
                        {videoUrl && websiteUrl && ', '}
                        {websiteUrl && (
                            <a
                                href={websiteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:underline underline-offset-2 font-medium"
                            >
                                website
                            </a>
                        )}
                        )
                    </>
                )}
            </span>
        </div>
    );
};

export default RecipeInspiration;
