export default function robots() {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
        },
        sitemap: "https://ektamechworks.vercel.app/sitemap.xml",
    };
}
