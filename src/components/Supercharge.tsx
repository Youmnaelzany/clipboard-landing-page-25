import Image from "next/image";

import Wrapper from "./Wrapper";

const Supercharge = () => {
  return (
    <section>
      <Wrapper className="space-y-[5.5rem] md:space-y-[4.5rem]">
        <div className="mx-auto flex max-w-[19.5rem] flex-col items-center justify-center gap-4 text-center md:max-w-[38.5rem] lg:max-w-[45.625rem]">
          <h2 className="md:tracing-[-0.037rem] text-[1.75rem] leading-[125%] font-semibold tracking-[-0.031rem] text-[#4C545C] md:text-4xl">
            Access Clipboard anywhere
          </h2>
          <p className="text-base leading-[150%] font-normal tracking-[0.009rem] text-[#9EABB2] md:text-xl">
            Whether you&apos;re on the go, or at your computer, you can access
            all your Clipboard snippets in a few simple clicks.
          </p>
        </div>
        <div className="flex flex-col items-center justify-center gap-16 md:gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
          <div className="flex w-[19.5rem] flex-col items-center justify-center gap-4 text-center md:w-[21.875rem]">
            <Image
              src="/icon-blacklist.svg"
              alt="List Icon"
              width={44}
              height={40}
              className="pb-6"
            />
            <h3 className="text-2xl leading-[125%] font-semibold tracking-[-0.025rem] text-[#4C545C]">
              Quick Search
            </h3>
            <p className="text-base leading-[150%] font-normal tracking-[0.009rem] text-[#9EABB2]">
              Easily search your snippets by content, category, web address,
              application, and more.
            </p>
          </div>
          <div className="flex w-[19.5rem] flex-col items-center justify-center gap-4 text-center md:w-[21.875rem]">
            <Image
              src="/icon-text.svg"
              alt="Text Icon"
              width={36}
              height={32}
              className="pb-6"
            />
            <h3 className="text-2xl leading-[125%] font-semibold tracking-[-0.025rem] text-[#4C545C]">
              iCloud Sync
            </h3>
            <p className="text-base leading-[150%] font-normal tracking-[0.009rem] text-[#9EABB2]">
              Instantly saves and syncs snippets across all your devices.
            </p>
          </div>
          <div className="flex w-[19.5rem] flex-col items-center justify-center gap-4 text-center md:w-[21.875rem]">
            <Image
              src="/icon-preview.svg"
              alt="Text Icon"
              width={50}
              height={32}
              className="pb-6"
            />
            <h3 className="text-2xl leading-[125%] font-semibold tracking-[-0.025rem] text-[#4C545C]">
              Complete History
            </h3>
            <p className="text-base leading-[150%] font-normal tracking-[0.009rem] text-[#9EABB2]">
              Retrieve any snippets from the first moment you started using the
              app.
            </p>
          </div>
        </div>
      </Wrapper>
    </section>
  );
};
export default Supercharge;
