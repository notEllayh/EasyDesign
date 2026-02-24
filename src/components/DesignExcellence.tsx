import { RiDrawLine } from "@remixicon/react";
import { RiPenNibLine } from "@remixicon/react";
import { RiBrushLine } from "@remixicon/react";
import { RiLayout4Line } from "@remixicon/react";

const DesignExcellence = () => {
    return (
    <section className="bg-[#090a0b] text-white p-8">
    <h2 className="text-center text-[#ef4343] mb-4 border border-gray-600 rounded-2xl w-fit px-4 py-1 mx-auto">Design Excellence</h2>

    <div className="text-center">
        <h2 className="text-[#f04343] text-2xl md:text-4xl font-bold">Design that Works Hard for Your Brand</h2>
        <p className="text-[17px] text-gray-400 mt-5">Explore our design capabilities, choose the plan that fits, and browse selected works<span className="block">from our portfolio.</span></p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 text text-center">
            <div className="items-center border border-gray-600 p-7 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300">
                <div className="w-12 mx-auto justify-center border p-3 rounded-[10px] bg-[#412023] text-[#ef4343]">
                <RiDrawLine/>
                </div>
                <p className="font-bold mt-2">UI/UX Design</p>
                <p className="mt-2 text-sm text-gray-400">Human-centered, accessible interfaces that delight users and drive business outcomes.</p>
            </div>

            <div className="items-center border border-gray-600 p-7 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300">
                <div className="w-12 mx-auto justify-center border p-3 rounded-[10px] bg-[#412023] text-[#ef4343]">
                <RiPenNibLine/>
                </div>
                <p className="font-bold mt-2">Branding & Identity</p>
                <p className="mt-2 text-sm text-gray-400">Distinctive brand systems, from logos to style guides, built for consistency.</p>
            </div>

            <div className="items-center border border-gray-600 p-7 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300">
                <div className="w-12 mx-auto justify-center border p-3 rounded-[10px] bg-[#412023] text-[#ef4343]">
                <RiBrushLine/>
                </div>
                <p className="font-bold mt-2">Graphic Design</p>
                <p className="mt-2 text-sm text-gray-400">Compelling visuals for campaigns, social media, and presentations.</p>
            </div>

            <div className="items-center border border-gray-600 p-7 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300">
                <div className="w-12 mx-auto justify-center border p-3 rounded-[10px] bg-[#412023] text-[#ef4343]">
                <RiLayout4Line/>
                </div>
                <p className="font-bold mt-2">Responsive Layouts</p>
                <p className="mt-2 text-sm text-gray-400">Pixel-perfect experiences across devices with mobile-first thinking.</p>
            </div>
    </div>


    <div className="mt-20">
        <div className="text-center">
            <h2 className="text-2xl md:text-3xl font-semibold">Which Plan Is For You?</h2>
            <p className="text-sm text-gray-400 mt-1">Compare packages and find your fit. View full details in Pricing.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-7 items-center">
            <div className="items-center border border-gray-600 p-5 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300">
                <p className="font-semibold">Basic Design</p>
                <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-400">Great for starters</p>
                    <a href="#"><button className="bg-[#121417] border border-gray-600 p-1 w-25 rounded-lg font-semibold text-sm cursor-pointer hover:bg-[#ef4343]">See details</button></a>
                </div>
            </div>

            <div className="items-center border border-gray-600 p-5 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300">
                <p className="font-semibold">Pro Design</p>
                <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-400">Best value</p>
                    <a href="#"><button className="bg-[#121417] border border-gray-600 p-1 w-25 rounded-lg font-semibold text-sm cursor-pointer hover:bg-[#ef4343]">See details</button></a>
                </div>
            </div>

            <div className="items-center border border-gray-600 p-5 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300">
                <p className="font-semibold">Brand Suite</p>
                <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-400">Full identity package</p>
                    <a href="#"><button className="bg-[#121417] border border-gray-600 p-1 w-25 rounded-lg font-semibold text-sm cursor-pointer hover:bg-[#ef4343]">See details</button></a>
                </div>
            </div>
        </div>
    </div>
   </section>
    )
} 

export default DesignExcellence 