import { FC } from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import { PrismicNextImage } from "@prismicio/next";


export type PhotoHomePageProps = SliceComponentProps<Content.PhotoHomePageSlice>;

const PhotoHomePage: FC<PhotoHomePageProps> = ({ slice }) => {
  return (
    <section
      data-slice-type={slice.slice_type}
      data-slice-variation={slice.variation}
      className="w-full"
    >
      <PrismicNextImage
        field={slice.primary.mainphotohomepage}
        className="h-[300px] w-full object-cover md:h-[334px]"
        priority
      />
    </section>
  );
};

export default PhotoHomePage;
