import { ListingPage, listingMetadata, slugsOf, type SlugProps } from "@/components/brand/ListingPage";

export const dynamicParams = false;
export const generateStaticParams = () => slugsOf("cars");
export const generateMetadata = (props: SlugProps) => listingMetadata("cars", props);

export default function Page({ params }: SlugProps) {
  return <ListingPage brand="cars" params={params} />;
}
