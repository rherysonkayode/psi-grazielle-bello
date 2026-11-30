import { SITE_URL } from "@/lib/site";

// Gerado uma vez no build (exportação estática).
// Sem `lastModified`: ele trazia a data de cada build, dizendo ao Google que tudo
// mudava a cada publicação, e o Google passa a ignorar datas assim.
export const dynamic = "force-static";

export default function sitemap() {
  return [{ url: SITE_URL }, { url: `${SITE_URL}/privacidade` }];
}
