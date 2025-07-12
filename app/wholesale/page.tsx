import WholesaleHero from "@/components/WholesaleHero"
import WholesalePartnership from "@/components/WholesalePartnership"
import WholesaleContact from "@/components/WholesaleContact"

export const metadata = {
  title: "Wholesale Partnership - Sabbatical Coffee",
  description:
    "Partner with Sabbatical Coffee for premium wholesale coffee that enhances your café's atmosphere and customer experience.",
}

export default function WholesalePage() {
  return (
    <main>
      <WholesaleHero />
      <WholesalePartnership />
      <WholesaleContact />
    </main>
  )
}
