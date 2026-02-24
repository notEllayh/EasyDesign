import { RiStarSFill } from "@remixicon/react";
import { RiCircleFill } from "@remixicon/react";
import { RiTeamFill  } from "@remixicon/react";
import { RiTrophyFill } from "@remixicon/react";
import {  RiFlashlightFill } from "@remixicon/react";

const Hero = () => {
    return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden p-8 bg-[#0e0f12] text-white lg:max-w-[100vw] mx-auto">
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full blur-xl bg-[#f04343]/20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 rounded-full blur-xl bg-[#f04343]/20 animate-pulse"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                <div className="">
                    <div className="mb-4 border border-gray-600 rounded-2xl text-center w-fit px-4 py-1">
                    <p className="text-sm">Welcome to EasyDesign Tech Ltd.</p>
                    </div>
                    <h2 className="text-2xl md:text-4xl font-bold mb-3">Let's Build<span className="block text-[#ef4343]">The Future Together</span></h2>
                    <p className="text-gray-400 text-[16px] mb-4">We power your brand with seamless <span className="text-[#ef4343]">eSIM solutions</span>, stunning<span className="text-[#ef4343]"> web & app development</span>, bold <span className="text-[#ef4343]"> branding</span>, and smart <span className="text-[#ef4343]"> data systems</span> - all crafted to help your business grow faster and smarter.</p>
                    <p className="text-gray-400">Tech made simple. Results made real.</p>
                    
                    <div className="flex gap-4 mt-5 items-center">
                        <button className="bg-[#ef4343] p-1.5 rounded-lg cursor-pointer w-40 font-semibold text-sm">Start Your Journey</button>
                        <button className="p-1.5 rounded-lg cursor-pointer w-40 font-semibold text-sm border border-gray-600">View Portfolio</button>
                    </div>

                    <div className="flex gap-5 items-center mt-5">
                        <div className="flex space-x-1 items-center">
                        <RiCircleFill className="text-[#ef4444]" /> 
                        <RiCircleFill className="text-[#ef4444]" />
                        <RiCircleFill className="text-[#ef4444]" />
                        <p className="font-semibold">200+<span className="block text-sm text-gray-400">Happy Clients</span></p>
                        </div>

                        <div className="flex gap-1 items-center">
                            <RiStarSFill className="text-[#ef4444] text-[12px]" />
                            <RiStarSFill className="text-[#ef4444] text-[12px]" />
                            <RiStarSFill className="text-[#ef4444] text-[12px]" />
                            <RiStarSFill className="text-[#ef4444] text-[12px]" />
                            <RiStarSFill className="text-[#ef4444] text-[12px]" />
                            <p className="font-semibold">4.9/5<span className="block text-sm text-gray-400">Review</span></p>
                        </div>
                    </div>
                </div>

                    <div className="relative flex justify-center lg:justify-end">
                        <div className="relative">
                        <div className="absolute -top-4 md:-left-8">
                            <div className="flex items-center gap-3 p-4 bg-[#15181c] border border-gray-600 rounded-xl animate-bounce duration-100">
                            <RiTrophyFill className="border p-1 rounded bg-[#412023] text-[#ef4343]" />
                            <p className="font-semibold">150+<span className="block text-sm text-gray-400">Projects Completed</span></p>
                            </div>
                        </div>

                        <div className="absolute bottom-1 md:-left-12">
                            <div className="flex items-center gap-3 p-4 bg-[#15181c] border border-gray-600 rounded-xl animate-bounce duration-100">
                            <RiFlashlightFill className="border p-1 rounded bg-[#412023] text-[#ef4343]" />
                            <p className="font-semibold">24/7<span className="block text-sm text-gray-400">Support</span></p>
                            </div>
                        </div>

                        <div className="absolute top-30 md:top-12 right-0 md:right-0">
                            <div className="flex items-center gap-3 p-4 bg-[#15181c] border border-gray-600 rounded-xl animate-bounce duration-100">
                            <RiTeamFill className="border p-1 rounded bg-[#412023] text-[#ef4343]" />
                            <p className="font-semibold">99%<span className="block text-sm text-gray-400">Client Satisfaction</span></p>
                            </div>
                        </div>
                        <div className="w-96 h-96 rounded-3xl overflow-hidden lg:w-125 lg:h-125 xl:w-150 xl:h-150">
                        <iframe src="https://my.spline.design/genkubgreetingrobot-gA74o4liew5sv9xajB9zbPay/" frameBorder="0" className="w-full h-full"></iframe>
                        </div>
                        </div>
                    </div>
                </div>
    </section>
    )
} 

export default Hero 