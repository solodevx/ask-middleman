import { ListingPage, listingMetadata, slugsOf, type SlugProps } from "@/components/brand/ListingPage";

export const dynamicParams = false;
export const generateStaticParams = () => slugsOf("land");
export const generateMetadata = (props: SlugProps) => listingMetadata("land", props);

export default function Page({ params }: SlugProps) {
  return <ListingPage brand="land" params={params} />;
}
