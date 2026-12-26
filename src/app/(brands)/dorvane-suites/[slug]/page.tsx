import { ListingPage, listingMetadata, slugsOf, type SlugProps } from "@/components/brand/ListingPage";

export const dynamicParams = false;
export const generateStaticParams = () => slugsOf("stay");
export const generateMetadata = (props: SlugProps) => listingMetadata("stay", props);

export default function Page({ params }: SlugProps) {
  return <ListingPage brand="stay" params={params} />;
}
