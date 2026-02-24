import {  RiCheckLine } from "@remixicon/react";

const Pricing = () => {
    return (
<section className="min-h-screen bg-[#090a0b] text-white p-8 lg:max-w-[100vw] mx-auto" id="pricing">
    <div className="text-center">
        <p className="mb-4 text-sm text-[#ef4343] border border-gray-600 rounded-2xl text-center w-fit mx-auto px-4 py-1">Pricing Plans</p>
        <h2 className="text-2xl font-bold">Not Sure Which Plan<span className="block text-[#ef4343]">Is For You?</span></h2>
        <p className="mt-5 text-gray-400">Our pricing is flexible and tailored to each project. We cater to both UK and international clients, offering customized web solutions and a range of additional services, such as branding, graphic design, and social media management, based on the complexity and requirements of your project.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
        <div className=" border border-gray-600 p-10 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300 hover:scale-101">
            <h4 className="text-center font-bold">BASIC</h4>
            <div className="flex items-center text-center gap-1 w-fit mx-auto">
                <p className="text-[#ef4343] font-bold text-3xl">£<span className="text-white">500</span></p>
                <span className="text-sm text-gray-400">starting from</span>
            </div>
            <p className="text-sm text-gray-400 text-center">Perfect for small businesses getting started</p>

            <div className="flex items-center gap-3 mt-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">Standard Website Design</p>
            </div>

            <div className="flex items-center gap-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">Basic Branding Consultation</p>
            </div>

            <div className="flex items-center gap-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">Basic Customer Support</p>
            </div>

            <div className="flex items-center gap-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">SEO Setup</p>
            </div>

            <div className="flex items-center gap-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">Social Media Setup Assistance</p>
            </div>

            <div className="flex items-center gap-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">Graphic Design</p>
            </div>

            <div className="flex items-center gap-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">Video Editing</p>
            </div>

            <button className="bg-[#121417] border border-gray-600 mt-5 p-1.5 w-full rounded-lg font-medium text-sm cursor-pointer hover:bg-[#ef4343]">Request a Quote</button>
        </div>

        <div className=" border border-[#ef4343] p-10 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300 hover:scale-101">
            <h4 className="text-center font-bold">STANDARD</h4>
            <div className="flex items-center text-center gap-1 w-fit mx-auto">
                <p className="text-[#ef4343] font-bold text-3xl">£<span className="text-white">1,500</span></p>
                <span className="text-sm text-gray-400">starting from</span>
            </div>
            <p className="text-sm text-gray-400 text-center">Most popular choice for growing businesses</p>

            <div className="flex items-center gap-3 mt-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">Custom Website Design</p>
            </div>

            <div className="flex items-center gap-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">Comprehensive Branding Services</p>
            </div>

            <div className="flex items-center gap-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">SEO Optimization</p>
            </div>

            <div className="flex items-center gap-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">Social Media Management</p>
            </div>

            <div className="flex items-center gap-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">Basic Video Editing</p>
            </div>

            <div className="flex items-center gap-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">Email Integration</p>
            </div>

            <div className="flex items-center gap-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">E-commerce Support</p>
            </div>

             <div className="flex items-center gap-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">Advanced Customizations</p>
            </div>

            <button className="bg-[#ef4343] mt-5 p-1.5 w-full rounded-lg font-medium text-sm cursor-pointer hover:bg-[#121417]">Request a Quote</button>
        </div>

        <div className=" border border-gray-600 p-10 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300 hover:scale-101">
            <h4 className="text-center font-bold">PREMIUM</h4>
            <div className="flex items-center text-center gap-1 w-fit mx-auto">
                <p className="text-[#ef4343] font-bold text-3xl">£<span className="text-white">3,000</span></p>
                <span className="text-sm text-gray-400">starting from</span>
            </div>
            <p className="text-sm text-gray-400 text-center">Complete solution for enterprise clients</p>

            <div className="flex items-center gap-3 mt-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">Fully Custom Website Design</p>
            </div>

            <div className="flex items-center gap-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">24/7 Premium Support</p>
            </div>

            <div className="flex items-center gap-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">Advanced SEO & Marketing Tools</p>
            </div>

            <div className="flex items-center gap-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">E-commerce Integration</p>
            </div>

            <div className="flex items-center gap-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">Social Media Campaigns</p>
            </div>

            <div className="flex items-center gap-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">Professional Video Editing</p>
            </div>

            <div className="flex items-center gap-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">Web & App Development</p>
            </div>

             <div className="flex items-center gap-3">
                <RiCheckLine className="text-[#ef4343]" />
                <p className="text-[14px] text-gray-400">Role-based Access</p>
            </div>

            <button className="bg-[#121417] mt-5 p-1.5 w-full rounded-lg font-medium text-sm border border-gray-600 cursor-pointer hover:bg-[#ef4343]">Request a Quote</button>
        </div>
    </div>

    <div className="mt-10 text-center">
        <h3 className="text-2xl font-bold">Have Questions About Our Pricing?</h3>
        <p className="text-sm text-gray-400 mt-5">Our team is here to help you choose the perfect plan for your business needs. We offer transparent pricing with no hidden fees.</p>
        <button className="mt-5 p-1.5 bg-[#ef4343] rounded-lg w-90 font-medium cursor-pointer hover:bg-black hover:border hover:border-[#ef4343] transition duration-300">Schedule Consultation</button>
    </div>
  </section>
    )
} 

export default Pricing