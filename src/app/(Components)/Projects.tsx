"use client";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import Image from 'next/image';
import Wedriveglobals from "../../../public/projects/wedriveglobals.png";
import Agilemania from '../../../public/projects/agilemania.png';
import Premieragile from "../../../public/projects/premieragile.png";
import { GoArrowUpRight } from "react-icons/go";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function Projects() {
 return (
    <>
        <div className="flex justify-between items-center">
            <h2 className="text-3xl md:text-4xl text-black dark:text-white max-w-4xl">
                <TextGenerateEffect words="WHAT I HAVE DONE Projects" />  
            </h2>
            <Button className="mt-6 rounded-2xl flex gap-1" variant="outline">
                <Link href="/projects">See Projects </Link><GoArrowUpRight />
            </Button>
        </div>
        <div className="w-full h-px dark:bg-zinc-800 bg-neutral-300 mt-4"></div>
        <div className="grid grid-flow-col grid-rows-3 gap-4 pt-10 justify-center">
            <div className="row-start-1 row-end-4 mb-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="rounded-3xl max-w-[350px] border dark:border-zinc-700 dark:bg-[linear-gradient(180deg,#27272a,#18181b)] bg-[linear-gradient(180deg,#fafafa,#f5f5f5)] bg-dark group">
                        <div className="rounded-3xl overflow-hidden dark:bg-neutral-600 flex items-start max-h-[350px]">
                            <Image src={Agilemania} alt='logo' className="shrink-0 w-full h-full object-cover" />
                        </div>
                        <div className="flex flex-col justify-center items-center mb-2">
                            <Link href="https://agilemania.com" target="_blank">
                                <p className="text-center p-2 flex gap-1 justify-center items-center">Agilemania <GoArrowUpRight /></p>
                            </Link>
                            <div className="flex gap-3">
                                <Badge asChild className="bg-orange">
                                    <Link href="javascript;">Laravel</Link>
                                </Badge>
                                <Badge asChild className="bg-blue">
                                    <Link href="javascript;">Jquery</Link>
                                </Badge>
                                <Badge asChild className="dark:bg-primary bg-green">
                                    <Link href="javascript;">Stripe</Link>
                                </Badge>
                                <Badge asChild className="bg-violet">
                                    <Link href="javascript;">Razorpay</Link>
                                </Badge>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-3xl max-w-[350px] border dark:border-zinc-700 dark:bg-[linear-gradient(180deg,#27272a,#18181b)] bg-[linear-gradient(180deg,#fafafa,#f5f5f5)] bg-dark group">
                        <div className="rounded-3xl overflow-hidden dark:bg-neutral-600 flex items-start max-h-[350px]">
                            <Image src={Wedriveglobals} alt='logo' className="shrink-0 w-full h-full object-cover" />
                        </div>
                        <div className="flex flex-col justify-center items-center mb-2">
                            <Link href="https://wedriveglobal.com" target="_blank">
                                <p className="text-center p-2 flex gap-1 justify-center items-center">Wedriveglobal <GoArrowUpRight /></p>
                            </Link>
                            <div className="flex gap-3">
                                <Badge asChild className="bg-orange">
                                    <Link href="javascript;">Laravel</Link>
                                </Badge>
                                <Badge asChild className="bg-violet">
                                    <Link href="javascript;">Bootstrap</Link>
                                </Badge>
                                <Badge asChild className="bg-blue">
                                    <Link href="javascript;">Jquery</Link>
                                </Badge>
                                <Badge asChild className="dark:bg-primary bg-green">
                                    <Link href="javascript;">Stripe</Link>
                                </Badge>
                            </div>
                        </div>
                    </div>
                    <div className="rounded-3xl max-w-[350px] border dark:border-zinc-700 dark:bg-[linear-gradient(180deg,#27272a,#18181b)] bg-[linear-gradient(180deg,#fafafa,#f5f5f5)] bg-dark group">
                        <div className="rounded-3xl overflow-hidden dark:bg-neutral-600 flex items-start max-h-[350px]">
                            <Image src={Premieragile} alt='logo' className="shrink-0 w-full h-full object-cover" />
                        </div>
                        <div className="flex flex-col justify-center items-center mb-2">
                            <p className="text-center p-2 flex gap-1 justify-center items-center">Premieragile <GoArrowUpRight /></p>
                            <div className="flex gap-3">
                                <Badge asChild className="bg-orange">
                                    <Link href="javascript;">Laravel</Link>
                                </Badge>
                                <Badge asChild className="bg-blue">
                                    <Link href="javascript;">Jquery</Link>
                                </Badge>
                                <Badge asChild className="dark:bg-primary bg-green">
                                    <Link href="javascript;">Stripe</Link>
                                </Badge>
                                <Badge asChild className="bg-violet">
                                    <Link href="javascript;">PhonePe</Link>
                                </Badge>
                            </div>
                        </div>
                    </div>
                </div> 
            </div>
        </div>
    </>
 )
}

export default Projects;