import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['en', 'bn'],
  defaultLocale: 'en',
  localePrefix: 'always',
  localeDetection: false,
});

export const config = {
  matcher: ['/', '/(bn|en)/:path*'],
};
