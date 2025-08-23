import Image from "next/image";

import Wrapper from "./Wrapper";

const Supercharge = () => {
  return (
    <section>
      <Wrapper className="space-y-[88px] md:space-y-[72px]">
        <div className="flex items-center justify-center text-center flex-col gap-4 max-w-[312px] md:max-w-[616px] lg:max-w-[730px] mx-auto">
          <h2 className="text-[#4C545C] font-semibold text-[28px] leading-[125%] tracking-[-0.5px] md:text-4xl md:tracing-[-0.6px]">
            Access Clipboard anywhere
          </h2>
          <p className="text-[#9EABB2] font-normal leading-[150%] text-base tracking-[0.15px] md:text-xl">
            Whether you&apos;re on the go, or at your computer, you can access
            all your Clipboard snippets in a few simple clicks.
          </p>
        </div>
        <div className="flex flex-col items-center justify-center lg:flex-row lg:items-start lg:justify-between gap-16 md:gap-12 lg:gap-8">
          <div className="flex flex-col items-center justify-center text-center  gap-4 w-[312px] md:w-[350px] ">
            <Image
              src="/icon-blacklist.svg"
              alt="List Icon"
              width={44}
              height={40}
              className="pb-6"
            />
            <h3 className="text-[#4C545C] font-semibold text-2xl leading-[125%] tracking-[-0.4px]">
              Quick Search
            </h3>
            <p className="text-[#9EABB2] font-normal leading-[150%] text-base tracking-[0.15px]">
              Easily search your snippets by content, category, web address,
              application, and more.
            </p>
          </div>
          <div className="flex flex-col items-center justify-center text-center  gap-4 w-[312px] md:w-[350px] ">
            <Image
              src="/icon-text.svg"
              alt="Text Icon"
              width={36}
              height={32}
              className="pb-6"
            />
            <h3 className="text-[#4C545C] font-semibold text-2xl leading-[125%] tracking-[-0.4px]">
              iCloud Sync
            </h3>
            <p className="text-[#9EABB2] font-normal leading-[150%] text-base tracking-[0.15px]">
              Instantly saves and syncs snippets across all your devices.
            </p>
          </div>
          <div className="flex flex-col items-center justify-center text-center  gap-4 w-[312px] md:w-[350px]">
            <Image
              src="/icon-preview.svg"
              alt="Text Icon"
              width={50}
              height={32}
              className="pb-6"
            />
            <h3 className="text-[#4C545C] font-semibold text-2xl leading-[125%] tracking-[-0.4px]">
              Complete History
            </h3>
            <p className="text-[#9EABB2] font-normal leading-[150%] text-base tracking-[0.15px]">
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
