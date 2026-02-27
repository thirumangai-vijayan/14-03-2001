"use client";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import Image from 'next/image';
import Ncvtc from "../../../public/projects/ncvtc.png";
import Arammilk from "../../../public/projects/arammilk.png";
import Einstroacadamy from "../../../public/projects/einstroacadamy.png";
import Indriya from "../../../public/projects/indriya.png";
import AdvanceAgility from "../../../public/projects/advanceagility.png";
import Premieragile from "../../../public/projects/premieragile.png";
import Freshma from "../../../public/projects/freshma.png";
import Tealagro from "../../../public/projects/tealagro.png";
import Codpic from "../../../public/projects/codpic.png";
import Agilemania from "../../../public/projects/agilemania.png";
import Wedriveglobals from "../../../public/projects/wedriveglobals.png";
import { GoArrowUpRight } from "react-icons/go";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

function page() {
    interface EnumServiceItem {
        name: string;
        color: string;
    }

    interface projects{
        name:String,
        image_name:String,
        url:String,
        tech_stack ?:Array<EnumServiceItem>,
        key:any
    }
    const projects=[
        {
            "name":"Agilemania",
            "image_name":Agilemania,
            "url":"https://agilemania.com",
            "tech_stack":[
                {
                    "name":"Laravel",
                    "color":"bg-orange"
                },
                {
                    "name":"Jquery",
                    "color":"bg-blue"
                },
                {
                    "name":"Stripe",
                    "color":"dark:bg-primary bg-green"
                },
                {
                    "name":"Razorpay",
                    "color":"bg-violet"
                }
            ]
        },
        {
            "name":"Premieragile",
            "image_name":Premieragile,
            "url":"https://premieragile.com",
            "tech_stack":[
                {
                    "name":"Laravel",
                    "color":"bg-orange"
                },
                {
                    "name":"Jquery",
                    "color":"bg-blue"
                },
                {
                    "name":"Stripe",
                    "color":"dark:bg-primary bg-green"
                },
                {
                    "name":"PhonePe",
                    "color":"bg-violet"
                }
            ]
        },
        {
            "name":"Wedriveglobal",
            "image_name":Wedriveglobals,
            "url":"https://wedriveglobal.com",
            "tech_stack":[
                {
                    "name":"Laravel",
                    "color":"bg-orange"
                },
                {
                    "name":"Jquery",
                    "color":"bg-blue"
                },
                {
                    "name":"Stripe",
                    "color":"dark:bg-primary bg-green"
                },
                {
                    "name":"Bootstrap",
                    "color":"bg-violet"
                }
            ]
        },
        {
            "name":"Ncvtc",
            "image_name":Ncvtc,
            "url":"https://ncvtc.org",
            "tech_stack":[
                {
                    "name":"Laravel",
                    "color":"bg-orange"
                },
                {
                    "name":"Jquery",
                    "color":"bg-blue"
                },
                {
                    "name":"Stripe",
                    "color":"dark:bg-primary bg-green"
                },
                {
                    "name":"Bootstrap",
                    "color":"bg-violet"
                }
            ]
        },
        {
            "name":"Arammilk",
            "image_name":Arammilk,
            "url":"https://arammilk.com",
            "tech_stack":[
                {
                    "name":"Laravel",
                    "color":"bg-orange"
                },
                {
                    "name":"Jquery",
                    "color":"bg-blue"
                },
                {
                    "name":"Stripe",
                    "color":"dark:bg-primary bg-green"
                },
                {
                    "name":"Bootstrap",
                    "color":"bg-violet"
                }
            ]
        },
        {
            "name":"Einstroacadamy",
            "image_name":Einstroacadamy,
            "url":"https://einstroacadamy.com",
            "tech_stack":[
                {
                    "name":"Laravel",
                    "color":"bg-orange"
                },
                {
                    "name":"Jquery",
                    "color":"bg-blue"
                },
                {
                    "name":"Stripe",
                    "color":"dark:bg-primary bg-green"
                },
                {
                    "name":"Bootstrap",
                    "color":"bg-violet"
                }
            ]
        },
        {
            "name":"Indriya",
            "image_name":Indriya,
            "url":"https://indriya.ngo",
            "tech_stack":[
                {
                    "name":"Laravel",
                    "color":"bg-orange"
                },
                {
                    "name":"Jquery",
                    "color":"bg-blue"
                },
                {
                    "name":"Stripe",
                    "color":"dark:bg-primary bg-green"
                },
                {
                    "name":"Bootstrap",
                    "color":"bg-violet"
                }
            ]
        },
        {
            "name":"AdvanceAgility",
            "image_name":AdvanceAgility,
            "url":"https://advanceagility.co.uk",
            "tech_stack":[
                {
                    "name":"Laravel",
                    "color":"bg-orange"
                },
                {
                    "name":"Jquery",
                    "color":"bg-blue"
                },
                {
                    "name":"Stripe",
                    "color":"dark:bg-primary bg-green"
                },
                {
                    "name":"Bootstrap",
                    "color":"bg-violet"
                }
            ]
        },
        {
            "name":"Freshma",
            "image_name":Freshma,
            "url":"https://freshma.in",
            "tech_stack":[
                {
                    "name":"Laravel",
                    "color":"bg-orange"
                },
                {
                    "name":"Jquery",
                    "color":"bg-blue"
                },
                {
                    "name":"Stripe",
                    "color":"dark:bg-primary bg-green"
                },
                {
                    "name":"Bootstrap",
                    "color":"bg-violet"
                }
            ]
        },
        {
            "name":"Tealagro",
            "image_name":Tealagro,
            "url":"https://tealagro.com",
            "tech_stack":[
                {
                    "name":"Laravel",
                    "color":"bg-orange"
                },
                {
                    "name":"Jquery",
                    "color":"bg-blue"
                },
                {
                    "name":"Stripe",
                    "color":"dark:bg-primary bg-green"
                },
                {
                    "name":"Bootstrap",
                    "color":"bg-violet"
                }
            ]
        },
        {
            "name":"Codpic",
            "image_name":Codpic,
            "url":"https://codpic.vercel.app",
            "tech_stack":[
                {
                    "name":"Laravel",
                    "color":"bg-orange"
                },
                {
                    "name":"Jquery",
                    "color":"bg-blue"
                },
                {
                    "name":"Stripe",
                    "color":"dark:bg-primary bg-green"
                },
                {
                    "name":"Bootstrap",
                    "color":"bg-violet"
                }
            ]
        }
    ]
    return (
        <>
            <h1 className="font-[1000] text-center md:text-6xl text-3xl dark:dark_mode py-2 max-w-[680px]">
                Explore <span className="inline leading-[0] bg-gradient-to-br bg-clip-text text-transparent from-[#E131F3] via-[#59B2EA] to-[#A7FC8F]">my Works</span>
            </h1>
            <div className="grid grid-flow-col grid-rows-3 gap-4 pt-10 justify-center">
                <div className="row-start-1 row-end-4 mb-4">
                    <div className="grid grid-cols-1 lg:grid-cols-3 md:grid-cols-2 gap-4">
                        {
                            projects.map((value,key)=>{
                                return (
                                    <div key={key} className="rounded-3xl max-w-[350px] border dark:border-zinc-700 dark:bg-[linear-gradient(180deg,#27272a,#18181b)] bg-[linear-gradient(180deg,#fafafa,#f5f5f5)] bg-dark group">
                                        <div className="rounded-3xl overflow-hidden dark:bg-neutral-600 flex items-start max-h-[350px]">
                                            <Image src={value?.image_name} alt='logo' className="shrink-0 w-full h-full object-cover" />
                                        </div>
                                        <div className="flex flex-col justify-center items-center mb-2">
                                            <Link href={value.url} target="_blank">
                                                <p className="text-center p-2 flex gap-1 justify-center items-center">{value?.name} <GoArrowUpRight /></p>
                                            </Link>
                                            <div className="flex gap-3">
                                                {
                                                    (value.tech_stack).map((p,k)=>{
                                                        return (
                                                            <Badge key={k} asChild className={p.color}>
                                                                <Link href="javascript;">{p.name}</Link>
                                                            </Badge>
                                                        )
                                                    })
                                                }
                                                {/* <Badge asChild className="bg-blue">
                                                    <Link href="javascript;">Jquery</Link>
                                                </Badge>
                                                <Badge asChild className="dark:bg-primary bg-green">
                                                    <Link href="javascript;">Stripe</Link>
                                                </Badge>
                                                <Badge asChild className="bg-violet">
                                                    <Link href="javascript;">Razorpay</Link>
                                                </Badge> */}
                                            </div>
                                        </div>
                                    </div>
                                )
                            })
                        }
                        {/* <div className="rounded-3xl max-w-[350px] border dark:border-zinc-700 dark:bg-[linear-gradient(180deg,#27272a,#18181b)] bg-[linear-gradient(180deg,#fafafa,#f5f5f5)] bg-dark group">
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
                        </div> */}
                    </div>
                </div>
            </div>
        </>
    )
}

export default page