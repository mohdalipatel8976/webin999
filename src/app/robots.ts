import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
            },
            {
                userAgent: ['GPTBot', 'ChatGPT-User', 'Google-Extended', 'Claude-Web', 'ClaudeBot', 'anthropic-ai', 'Amazonbot', 'PerplexityBot', 'YouBot', 'Applebot-Extended', 'cohere-ai'],
                allow: '/'
            },
            {
                userAgent: ['Bytespider', 'CCBot'],
                allow: '/'
            }
        ],
        sitemap: 'https://webin999.app/sitemap.xml',
    };
}
