import { RiCheckboxCircleLine } from "@remixicon/react";
import { RiFlashlightFill } from "@remixicon/react";
import { RiWifiLine} from "@remixicon/react";
import { RiGlobalLine } from "@remixicon/react";
import { RiShieldLine } from "@remixicon/react";
import { RiTimeLine } from "@remixicon/react";
import {  RiSmartphoneLine } from "@remixicon/react";
import {  RiArrowRightLine } from "@remixicon/react";
import esimImage from "../assets/images/esim-hero-BXAjK_02.jpg"; 
import esimFeaturesImage from "../assets/images/esim-features-EUA19Fe4.jpg";

const EsimTechnology = () => {
    return (
    <section className="bg-[#090a0b] text-white p-8" >
        <div data-aos="fade-up" data-aos-duration="1300">
        <div className="mb-4 border border-gray-600 rounded-2xl w-fit px-4 py-1 flex items-center gap-3 text-[#ef4343] text-sm mx-auto">
            <RiWifiLine /> 
            <p>eSIM Technology</p>
        </div>

        <div className="text-center">
            <h2 className="text-2xl md:text-4xl  font-bold mb-4">Stay Connected<span className="block text-[#ef4343]">Worldwide</span></h2>
            <p className="text-gray-400">Experience seamless global connectivity with our advanced eSIM solutions. No more <span className="block">switching SIM cards or worrying about roaming charges.</span></p>
        </div>

        <div className="mb-20 bg-[#121417]">
            <div className="rounded-lg border border-gray-600 mt-10">
                <div className="grid lg:grid-cols-2 gap-0 items-center">
                    <div className="p-8 lg:p-12">
                        <h3 className="text-1xl md:text-2xl font-bold mb-6"><span className="text-[#ef4343]">Revolutionary eSIM Technology</span></h3>
                        <p className="text-gray-400">Transform how you stay connected with our cutting-edge eSIM solutions. Perfect for travelers, businesses, and anyone who needs reliable global connectivity.</p>

                        <div className="grid sm:grid-cols-2 gap-4 my-8">
                            <div className="flex items-center space-x-3">
                                <RiCheckboxCircleLine className="text-[#ef4343]" />
                                <span className="text-sm text-gray-400">No roaming charges</span>
                            </div>

                            <div className="flex items-center space-x-3">
                                <RiCheckboxCircleLine className="text-[#ef4343]" />
                                <span className="text-sm text-gray-400">Multiple data plans</span>
                            </div>

                            <div className="flex items-center space-x-3">
                                <RiCheckboxCircleLine className="text-[#ef4343]" />
                                <span className="text-sm text-gray-400">Instant connectivity</span>
                            </div>

                            <div className="flex items-center space-x-3">
                                <RiCheckboxCircleLine className="text-[#ef4343]" />
                                <span className="text-sm text-gray-400">Eco-friendly solution</span>
                            </div>

                            <div className="flex items-center space-x-3">
                                <RiCheckboxCircleLine className="text-[#ef4343]" />
                                <span className="text-sm text-gray-400">Device compatibility</span>
                            </div>

                            <div className="flex items-center space-x-3">
                                <RiCheckboxCircleLine className="text-[#ef4343]" />
                                <span className="text-sm text-gray-400">Cost-effective rates</span>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button className="inline-flex items-center justify-center gap-2 text-sm font-medium bg-[#ef4343] rounded-md h-11 px-8 cursor-pointer">Get Your eSIM Now <RiArrowRightLine /></button>
                            <button className="inline-flex items-center justify-center gap-2 text-sm font-medium bg-[#121417] border border-gray-600 rounded-md h-11 px-8 cursor-pointer">View Data Plans</button>
                        </div>
                    </div>

                    <div className="relative h-80 lg:h-96">
                        <img src={esimImage} alt="" className="absolute inset-0 w-full h-full object-cover" />
                    </div>
                    </div>
                    </div>
                </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 text text-center">
            <div className="items-center border border-gray-600 p-7 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300">
                <div className="w-13 mx-auto flex justify-center border p-3 rounded-[10px] bg-[#412023] text-[#ef4343]">
                    <RiGlobalLine/>
                </div>
                <p className="font-bold mt-2">Global Coverage</p>
                <p className="mt-2 text-sm text-gray-400">Stay connected in 190+ countries with our extensive eSIM network coverage.</p>
            </div>

            <div className="items-center border border-gray-600 p-7 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300">
                <div className="w-13 mx-auto flex justify-center border p-3 rounded-[10px] bg-[#412023] text-[#ef4343]">
                    <RiFlashlightFill />
                </div>
                <p className="font-bold mt-2">Instant Activation</p>
                <p className="mt-2 text-sm text-gray-400">Get connected instantly with QR code activation - no physical SIM required.</p>
            </div>

            <div className="items-center border border-gray-600 p-7 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300">
                <div className="w-13 mx-auto flex justify-center border p-3 rounded-[10px] bg-[#412023] text-[#ef4343]">
                    <RiShieldLine />
                </div>
                <p className="font-bold mt-2">Secure Connection</p>
                <p className="mt-2 text-sm text-gray-400">Enterprise-grade security with encrypted data transmission worldwide.</p>
            </div>

            <div className="items-center border border-gray-600 p-7 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300">
                <div className="w-13 mx-auto flex justify-center border p-3 rounded-[10px] bg-[#412023] text-[#ef4343]">
                    <RiTimeLine />
                </div>
                <p className="font-bold mt-2">24/7 Support</p>
                <p className="mt-2 text-sm text-gray-400">Round-the-clock customer support to help you stay connected anywhere.</p>
            </div>
        </div>

      <div className="relative mt-10">
        <div className="rounded-lg shadow-sm overflow-hidden bg-[#2e181a]">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="relative h-64 lg:h-80 order-2 lg:order-1">
                    <img src={esimFeaturesImage} alt="" className="absolute inset-0 w-full h-full object-cover rounded-lg opacity-90" />
                    <div className="absolute inset-0 rounded-lg"></div>
                    <div className="absolute top-4 right-4 rounded-full px-3 py-2 animate-bounce bg-[#f04343]/30">
                        <RiSmartphoneLine className="text-[#f04343]" />
                    </div>

                     <div className="absolute bottom-4 left-4 rounded-full px-3 py-2 animate-pulse bg-[#f04343]/30">
                        <RiGlobalLine className="text-[#f04343]" />
                    </div>
                </div>

                <div className="p-8 order-1 lg:order-2">
                    <h3 className="text-2xl md:text-3xl font-bold mb-4 text-[#f04343]">Ready to Go Global</h3>
                    <p className="mb-6 text-gray-400">Join thousands of satisfied customers who trust our eSIM solutions for their global connectivity needs. Get started today and experience freedom from traditional SIM limitations.</p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="inline-flex items-center justify-center gap-2 text-sm font-medium rounded-md px-8 h-11 bg-[#f04343] cursor-pointer">Start Free Trial</button>
                        <button className="inline-flex items-center justify-center gap-2 text-sm font-medium rounded-md px-8 h-11 border border-gray-600 cursor-pointer hover:border-none hover:bg-[#f04343] transition duration-300">Contact Sales</button>
                    </div>
                </div>
            </div>
        </div>
      </div>
      </div>
    </section>

    )
} 

export default EsimTechnology 