import { Button } from "./ui/button";
import Wrapper from "./Wrapper";

const ClipboardFor = () => {
  return (
    <section className="py-32">
      <Wrapper className="flex flex-col items-center justify-center gap-14 md:gap-12">
        <div className="mx-auto flex max-w-[19.5rem] flex-col items-center justify-center gap-4 text-center md:max-w-[38.5rem] lg:max-w-[45.625rem]">
          <h2 className="md:tracing-[-0.037rem] text-[1.75rem] leading-[125%] font-semibold tracking-[-0.031rem] text-[#4C545C] md:text-4xl">
            Keep track of your snippets
          </h2>
          <p className="text-base leading-[150%] font-normal tracking-[0.009rem] text-[#9EABB2] md:text-xl">
            Clipboard instantly stores any item you copy in the cloud, meaning
            you can access your snippets immediately on all your devices. Our
            Mac and iOS apps will help you organize everything.
          </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-6 md:flex-row md:gap-4">
          <Button
            type="button"
            size={"lg"}
            className="rounded-full bg-[#26BBA4] text-white hover:shadow-2xl"
          >
            Download for iOS
          </Button>
          <Button
            type="button"
            size={"lg"}
            className="rounded-full bg-[#6174FF] text-white hover:shadow-2xl"
          >
            Download for Mac
          </Button>
        </div>
      </Wrapper>
    </section>
  );
};
export default ClipboardFor;
