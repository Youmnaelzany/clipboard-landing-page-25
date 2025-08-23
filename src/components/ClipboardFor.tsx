import { Button } from "./ui/button";
import Wrapper from "./Wrapper";

const ClipboardFor = () => {
  return (
    <section className="py-32">
      <Wrapper className="flex items-center justify-center gap-14 md:gap-12 flex-col">
        <div className="flex items-center justify-center text-center flex-col gap-4 max-w-[312px] md:max-w-[616px] lg:max-w-[730px] mx-auto">
          <h2 className="text-[#4C545C] font-semibold text-[28px] leading-[125%] tracking-[-0.5px] md:text-4xl md:tracing-[-0.6px]">
            Keep track of your snippets
          </h2>
          <p className="text-[#9EABB2] font-normal leading-[150%] text-base tracking-[0.15px] md:text-xl">
            Clipboard instantly stores any item you copy in the cloud, meaning
            you can access your snippets immediately on all your devices. Our
            Mac and iOS apps will help you organize everything.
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
export default ClipboardFor;
