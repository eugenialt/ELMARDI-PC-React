import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  keywords: string[];
}

const SEO: React.FC<SEOProps> = ({ title, description, keywords }) => {
  const shortKeywords = keywords.slice(0, 200).join(", ");

  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": title,
    "description": description,
    "keywords": keywords.slice(0, 400), 
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={`${description}. Ключевые слова: ${shortKeywords}`} />
      <script type="application/ld+json">{JSON.stringify(jsonLdData)}</script>
    </Helmet>
  );
};

export default SEO;
