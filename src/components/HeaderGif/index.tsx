import { UseGetIsDevice } from "@/hooks/useGetIsDevice";
import { UseGetSizeForDevices } from "@/hooks/useGetSizesForDevice";
import { handleClick } from "@/utils/handleClickNewWindow";
import { Box, Button, Heading, Text, VStack } from "@chakra-ui/react";

interface IHeaderGif {
  title?: string;
  subtitle?: string;
  tagline?: any;
  isButton?: boolean;
}
export const HeaderGif = ({
  title,
  subtitle,
  tagline,
  isButton = false,
}: IHeaderGif) => {
  const { headerGif } = UseGetSizeForDevices();
  const { isIpad, isIpadHorizontal, isMobile } = UseGetIsDevice();
  const headerWidth = isMobile || isIpad ? "100vw" : "80vw";

  return (
    <VStack
      w="full"
      // marginTop={headerGif.gifMargin}
      height="100vh"
      // paddingTop={headerGif.gifPadding}
    >
      <Box
        backgroundImage={`/bg.jpg`}
        backgroundSize="cover"
        backgroundPosition="center"
        backgroundRepeat="no-repeat"
        width={"100vw"}
        h={isMobile ? "40vh " : "100vh"}
      >
        <VStack
          spacing={10}
          height="full"
          justifyContent={"center"}
          margin={"auto"}
        >
          {title && (
            <Heading
              as="h2"
              size={headerGif.textSize}
              color="#FEFAE0"
              backgroundColor={"#4900CD"}
              padding={"5px"}
              fontStyle={"italic"}
            >
              {title}
            </Heading>
          )}
          {tagline && (
            <Heading
              as="h4"
              size={headerGif.textSize}
              color="#CDAF00"
              zIndex={99}
              flexWrap={"nowrap"}
              padding={"5px"}
              backgroundColor={"#4900CD"}
            >
              {tagline}
            </Heading>
          )}
          {subtitle && (
            <Text
              fontSize={headerGif.textSize}
              padding={"5px"}
              color="white"
              backgroundColor={"#4900CD"}
              textAlign={"center"}
            >
              {subtitle}
            </Text>
          )}

          <br />

          {isButton && (
            <Button
              marginTop={"500px"}
              color={"white"}
              backgroundColor={"#CDAF00"}
              size={"lg"}
              width={headerGif.gifButtonSize}
              p="10px"
              onClick={() => handleClick("https://forms.gle/tnCPdg9YHNqXm3ea9")}
              _hover={{ bg: "#5B19D2" }}
            >
              Apply Now!
            </Button>
          )}
        </VStack>
      </Box>
    </VStack>
  );
};
