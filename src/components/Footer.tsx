import Image from "next/image";
import Link from "next/link";
import { FaFacebookSquare } from "react-icons/fa";
import { FaInstagram, FaSquareXTwitter } from "react-icons/fa6";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import Wrapper from "./Wrapper";

const links = [
  { label: "FAQs", link: "/" },
  { label: "Contact Us", link: "/" },
  { label: "Privacy Policy", link: "/" },
  { label: "Press Kit", link: "/" },
  { label: "Install Guide", link: "/" },
];

const Footer = () => {
  return (
    <footer className="bg-[#F5F7F7] w-full h-auto">
      <Wrapper className="flex flex-col items-center justify-center gap-8 lg:flex-row lg:justify-between  mx-auto py-12">
        <div className="flex flex-col items-center justify-center gap-8 lg:flex-row lg:justify-between ">
          <Link href={"/"} className="cursor-pointer">
            <Image src="/logo.svg" alt="Logo" width={33} height={33} />
          </Link>
          <nav className="flex flex-col items-center justify-center gap-6 lg:flex-row lg:justify-between">
            {links.map(({ label, link }) => (
              <Link
                key={label}
                href={link}
                className="font-normal text-xl leading-[150%] tracking-[0.009rem] text-[#4C545C] hover:text-[#26BBA4] transition-colors duration-300 ease-in-out cursor-pointer"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center justify-between gap-6">
          <Tooltip>
            <TooltipTrigger>
              <FaFacebookSquare className="text-[#4C545C] hover:text-[#26BBA4] transition-colors duration-300 ease-in-out cursor-pointer size-6" />
            </TooltipTrigger>
            <TooltipContent>FaceBook</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger>
              <FaSquareXTwitter className="text-[#4C545C] hover:text-[#26BBA4] transition-colors duration-300 ease-in-out cursor-pointer size-6" />
            </TooltipTrigger>
            <TooltipContent>X</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger>
              <FaInstagram className="text-[#4C545C] hover:text-[#26BBA4] transition-colors duration-300 ease-in-out cursor-pointer size-6" />
            </TooltipTrigger>
            <TooltipContent>Instagram</TooltipContent>
          </Tooltip>
        </div>
      </Wrapper>
    </footer>
  );
};
export default Footer;
