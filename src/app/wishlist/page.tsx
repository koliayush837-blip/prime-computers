import Wishlist from "@/components/Wishlist";
import { PageHeading } from "@/components/Shared";
import { pageMeta } from "@/lib/seo";
export const metadata = {
  ...pageMeta(
    "Your Wishlist",
    "Your personal shortlist of sample computers and accessories at Yogesh Computers.",
    "/wishlist",
  ),
  robots: { index: false, follow: true },
};
export default function WishlistPage() {
  return (
    <>
      <PageHeading
        eyebrow="YOUR PERSONAL SHORTLIST"
        title="Your Wishlist"
        description="Keep the products you like in one place. Saved privately on this device."
      />
      <Wishlist />
    </>
  );
}
