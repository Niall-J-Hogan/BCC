import { ArticleComponent } from "@/components/ArticleComponent";
import { Footer } from "@/components/Footer";
import { HeaderGif } from "@/components/HeaderGif";
import { MobileArticleComponent } from "@/components/MobileArticleComponent";
import { NavBar } from "@/components/NavBar";
import { SponsorLogoContainer } from "@/components/SponsorLogoContainer";
import { UseGetIsDevice } from "@/hooks/useGetIsDevice";
import { UseGetSizeForDevices } from "@/hooks/useGetSizesForDevice";
import { VStack } from "@chakra-ui/react";
import Head from "next/head";
import {
  byTattoers,
  theArtists,
  theVendors,
  theVenue,
  theVibes,
  whenIsIt,
} from "../data/copy";

export const LandingPage = () => {
  const { isIpad, isIpadHorizontal, isMobile } = UseGetIsDevice();

  const headerWidth = isMobile ? "100vw" : "80vw";

  return (
    <VStack spacing={0} backgroundColor={"#979BFF"} h="100vh">
      <Head>
        <title>7 Hills Tattoo Convention</title>
        <meta
          name="Seven Hills Tattoo Convention | Sheffield’s Best Tattoo Convention"
          content="Seven Hills is Sheffield’s newest and best artist-run tattoo convention. Featuring the best artists from the UK and beyond, Seven Hills is by tattooers, for the people."
        />
      </Head>
      <VStack w="full" h="full">
        <NavBar />
        {isMobile ? <VStack h="300px"></VStack> : <></>}
        <HeaderGif
          // title={"Seven Hills Tattoo Convention"}
          // subtitle={"29/08/2026 - 30/08/2026"}
          // tagline="Kelham Island Museum"
          isButton={true}
        />
      </VStack>
    </VStack>
  );
};
