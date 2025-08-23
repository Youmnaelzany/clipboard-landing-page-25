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
    <footer className="h-auto w-full bg-[#F5F7F7]">
      <Wrapper className="mx-auto flex flex-col items-center justify-center gap-8 py-12 lg:flex-row lg:justify-between">
        <div className="flex flex-col items-center justify-center gap-8 lg:flex-row lg:justify-between">
          <Link href={"/"} className="cursor-pointer">
            <Image src="/logo.svg" alt="Logo" width={33} height={33} />
          </Link>
          <nav className="flex flex-col items-center justify-center gap-6 lg:flex-row lg:justify-between">
            {links.map(({ label, link }) => (
              <Link
                key={label}
                href={link}
                className="cursor-pointer text-xl leading-[150%] font-normal tracking-[0.009rem] text-[#4C545C] transition-colors duration-300 ease-in-out hover:text-[#26BBA4]"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center justify-between gap-6">
          <Tooltip>
            <TooltipTrigger>
              <FaFacebookSquare className="size-6 cursor-pointer text-[#4C545C] transition-colors duration-300 ease-in-out hover:text-[#26BBA4]" />
            </TooltipTrigger>
            <TooltipContent>FaceBook</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger>
              <FaSquareXTwitter className="size-6 cursor-pointer text-[#4C545C] transition-colors duration-300 ease-in-out hover:text-[#26BBA4]" />
            </TooltipTrigger>
            <TooltipContent>X</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger>
              <FaInstagram className="size-6 cursor-pointer text-[#4C545C] transition-colors duration-300 ease-in-out hover:text-[#26BBA4]" />
            </TooltipTrigger>
            <TooltipContent>Instagram</TooltipContent>
          </Tooltip>
        </div>
      </Wrapper>
    </footer>
  );
};
export default Footer;
