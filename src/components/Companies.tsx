import Image from "next/image";

import Wrapper from "./Wrapper";

const Companies = () => {
  return (
    <section className="pt-32">
      <Wrapper className="flex flex-col items-center justify-center md:flex-row md:flex-wrap gap-y-14 md:gap-x-20 lg:gap-x-24">
        <Image
          src="/logo-google.png"
          alt="Google Logo"
          width={165}
          height={49}
        />
        <Image src="/logo-hp.png" alt="HP Logo" width={135} height={56} />
        <Image src="/logo-ibm.png" alt="IBM Logo" width={139} height={51} />
        <Image
          src="/logo-microsoft.png"
          alt="Microsoft Logo"
          width={139}
          height={51}
        />
        <Image
          src="/logo-vector-graphics.png"
          alt="Vector Graphics Logo"
          width={125}
          height={30}
        />
      </Wrapper>
    </section>
  );
};
export default Companies;
