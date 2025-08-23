import Image from "next/image";

import { Button } from "./ui/button";
import Wrapper from "./Wrapper";

const History = () => {
  return (
    <section className="relative z-50 py-32">
      <Wrapper className="flex flex-col items-center justify-center">
        <div className="mb-16 md:mb-14">
          <Image src="/logo.svg" alt="Logo" width={125} height={125} />
        </div>
        <div className="mb-14 flex  flex-col items-center justify-center space-y-4 text-center md:mb-12 ">
          <h1 className="text-[2rem] leading-[125%] font-semibold tracking-[0.031rem] text-[#4C545C] md:text-[2.4rem] md:tracking-[-0.044rem] lg:text-[2.875rem]">
            A history of everything you copy
          </h1>
          <p className="text-base leading-[150%] tracking-[0.009rem] text-[#9EABB2] md:text-xl md:max-w-[40rem] lg:max-w-[45.625rem] max-w-[21rem]">
            Clipboard allows you to track and organize everything you copy.
            Instantly access your clipboard on all your devices.
          </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-6 md:flex-row md:gap-4">
          <Button
            type="button"
            size={"lg"}
            className="bg-[#26BBA4] text-white hover:shadow-2xl rounded-full"
          >
            Download for iOS
          </Button>
          <Button
            type="button"
            size={"lg"}
            className="bg-[#6174FF] text-white hover:shadow-2xl rounded-full"
          >
            Download for Mac
          </Button>
        </div>
      </Wrapper>
    </section>
  );
};
export default History;
