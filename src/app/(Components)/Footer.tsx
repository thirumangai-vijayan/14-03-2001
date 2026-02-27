import Image from "next/image";
import { GrGithub } from "react-icons/gr";
import { IoLogoInstagram } from "react-icons/io5";
import { IoLogoLinkedin } from "react-icons/io5";
import { GoMail } from "react-icons/go";
import Link from 'next/link'

function Footer() {
  return (
        <footer className="w-full flex justify-center items-center">
            <div className="max-w-5xl w-full border-t">
                <div className="flex justify-between mt-4">
                    <div className="text-sm text-red-400">
                        <span>
                        © {new Date().getFullYear()+" / "}
                        </span>
                        <span className="text-sm text-gray-400">
                        Thiru mangai
                        </span>
                    </div>
                    <div className="flex gap-7">
                        <Link target='_blank' href="https://github.com/Thirumangai-14" rel="noopener" aria-label="Github Account"><GrGithub/></Link>
                        <Link target='_blank' href="https://www.linkedin.com/in/thirumangai-vijayan" rel="noopener" aria-label="Linkedin Account"><IoLogoLinkedin/></Link>
                        <Link target='_blank' href="mailto:kvthirumangai2001@gmail.com" rel="noopener" aria-label="Linkedin Account"><GoMail /></Link>
                    </div>
                </div>
            </div>
        </footer>
  );
}

export default Footer;
