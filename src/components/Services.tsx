import { RiCodeLine } from "@remixicon/react";
import { RiDrawLine } from "@remixicon/react";
import { RiSmartphoneLine } from "@remixicon/react";
import { RiComputerLine } from "@remixicon/react";
import { RiSearchLine } from "@remixicon/react";
import { RiLineChartLine } from "@remixicon/react";
import { RiServerLine } from "@remixicon/react";
import { RiFlashlightFill } from "@remixicon/react";
import { RiCheckboxBlankCircleFill } from "@remixicon/react";
import serviceImage from "../assets/images/services-tech-DAP2EPVR.jpg";

const Services = () => {
    return (
    <section className="min-h-screen bg-[#090a0b] text-white p-8 lg:max-w-[100vw] mx-auto" id="services">
    <div className="">
        <p className="mb-4 text-sm text-[#ef4343] border border-gray-600 rounded-2xl text-center w-fit mx-auto px-4 py-1">Our Services</p>
    </div>

    <div className="text-center">
        <h2 className="text-2xl font-bold">What We Can Do<span className="block  text-[#ef4343] text-2xl font-bold">For You</span></h2>
        <p className="mt-5 text-[15px] text-gray-400 w-90 md:w-150 mx-auto">At EasyDesign Tech Ltd., we provide a range of digital solutions tailored to elevate your business. Our expertise spans from web development to digital marketing, ensuring your brand reaches its full potential online.</p>
    </div>


    <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="text-center border border-gray-600 p-5 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300 hover:scale-101">
            <div className="w-13 mx-auto flex justify-center  border p-3 rounded-[11px] bg-[#412023] text-[#ef4343]">
                <RiCodeLine/>
            </div>
            <h4 className="mt-5 font-semibold">Web Development</h4>
            <p className="mt-3 text-gray-400 text-[13px]">We build responsive and dynamic websites that deliver a seamless user experience across all devices.</p>
            <div className="mt-3">
                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">Custom Development</p>
                </div>

                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">Modern Frameworks</p>
                </div>

                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">Performance Optimized</p>
                </div>
                <button className="bg-[#121417] border border-gray-600 mt-5 p-1 w-50 rounded-lg font-semibold text-sm cursor-pointer hover:bg-[#ef4343]">Learn More</button>
            </div>
        </div> 

        <div className="items-center text-center border border-gray-600 p-5 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300 hover:scale-101">
            <div className="w-13 mx-auto flex justify-center  border p-3 rounded-[11px] bg-[#412023] text-[#ef4343]">
                <RiDrawLine/>
            </div>
            <h4 className="mt-5 font-semibold">UI/UX Design</h4>
            <p className="mt-3 text-gray-400 text-[13px]">Creating visually appealing and intuitive designs to enhance user interaction and engagement.</p>
            <div className="mt-3">
                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">User Research</p>
                </div>

                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">Wireframing</p>
                </div>

                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">Prototyping</p>
                </div>
                <button className="bg-[#121417] border border-gray-600 mt-5 p-1 w-50 rounded-lg font-semibold text-sm cursor-pointer hover:bg-[#ef4343]">Learn More</button>
            </div>
        </div>

        <div className="items-center text-center border border-gray-600 p-5 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300 hover:scale-101">
            <div className="w-13 mx-auto flex justify-center  border p-3 rounded-[11px] bg-[#412023] text-[#ef4343]">
                <RiSmartphoneLine/>
            </div>
            <h4 className="mt-5 font-semibold">Mobile App Development</h4>
            <p className="mt-3 text-gray-400 text-[13px]">Developing mobile applications that offer robust and engaging experiences on iOS and Android.</p>
            <div className="mt-3">
                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">Native Development</p>
                </div>

                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">Cross-Platform</p>
                </div>

                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">App Store Optimization</p>
                </div>
                <button className="bg-[#121417] border border-gray-600 mt-5 p-1 w-50 rounded-lg font-semibold text-sm cursor-pointer hover:bg-[#ef4343]">Learn More</button>
            </div>
        </div>

        <div className="items-center text-center border border-gray-600 p-5 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300 hover:scale-101">
            <div className="w-13 mx-auto flex justify-center  border p-3 rounded-[11px] bg-[#412023] text-[#ef4343]">
                <RiComputerLine/>
            </div>
            <h4 className="mt-5 font-semibold">Responsive Design</h4>
            <p className="mt-3 text-gray-400 text-[13px]">Mobile-first designs that look great on any device, ensuring seamless experience across platforms.</p>
            <div className="mt-3">
                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">Mobile First</p>
                </div>

                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">Cross-Browser</p>
                </div>

                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">Accessibility</p>
                </div>
                <button className="bg-[#121417] border border-gray-600 mt-5 p-1 w-50 rounded-lg font-semibold text-sm cursor-pointer hover:bg-[#ef4343]">Learn More</button>
            </div>
        </div>

        <div className="items-center text-center border border-gray-600 p-5 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300 hover:scale-101">
            <div className="w-13 mx-auto flex justify-center  border p-3 rounded-[11px] bg-[#412023] text-[#ef4343]">
                <RiSearchLine/>
            </div>
            <h4 className="mt-5 font-semibold">SEO Optimization</h4>
            <p className="mt-3 text-gray-400 text-[13px]">Optimizing your website to improve search engine rankings and increase organic traffic.</p>
            <div className="mt-3">
                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">Technical SEO</p>
                </div>

                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">Content Strategy</p>
                </div>

                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">Analytics</p>
                </div>
                <button className="bg-[#121417] border border-gray-600 mt-5 p-1 w-50 rounded-lg font-semibold text-sm cursor-pointer hover:bg-[#ef4343]">Learn More</button>
            </div>
        </div>

        <div className="items-center text-center border border-gray-600 p-5 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300 hover:scale-101">
            <div className="w-13 mx-auto flex justify-center  border p-3 rounded-[11px] bg-[#412023] text-[#ef4343]">
                <RiLineChartLine/>
            </div>
            <h4 className="mt-5 font-semibold">Digital Marketing</h4>
            <p className="mt-3 text-gray-400 text-[13px]">Implementing effective digital marketing strategies to increase online visibility and conversions.</p>
            <div className="mt-3">
                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">Social Media</p>
                </div>

                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">PPC Campaigns</p>
                </div>

                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">Content Marketing</p>
                </div>
                <button className="bg-[#121417] border border-gray-600 mt-5 p-1 w-50 rounded-lg font-semibold text-sm cursor-pointer hover:bg-[#ef4343]">Learn More</button>
            </div>
        </div>

        <div className="items-center text-center border border-gray-600 p-5 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300 hover:scale-101">
            <div className="w-13 mx-auto flex justify-center  border p-3 rounded-[11px] bg-[#412023] text-[#ef4343]">
                <RiServerLine/>
            </div>
            <h4 className="mt-5 font-semibold">Web Hosting & Maintenance</h4>
            <p className="mt-3 text-gray-400 text-[13px]">Providing reliable hosting services and ongoing maintenance to ensure smooth website operation.</p>
            <div className="mt-3">
                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">Secure Hosting</p>
                </div>

                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">24/7 Monitoring</p>
                </div>

                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">Regular Updates</p>
                </div>
                <button className="bg-[#121417] border border-gray-600 mt-5 p-1 w-50 rounded-lg font-semibold text-sm cursor-pointer hover:bg-[#ef4343]">Learn More</button>
            </div>
        </div>

        <div className="items-center text-center border border-gray-600 p-5 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300 hover:scale-101">
            <div className="w-13 mx-auto flex justify-center  border p-3 rounded-[11px] bg-[#412023] text-[#ef4343]">
                <RiFlashlightFill/>
            </div>
            <h4 className="mt-5 font-semibold">Performance Optimization</h4>
            <p className="mt-3 text-gray-400 text-[13px]">Websites optimized for speed and SEO, ensuring fast load times and top search engine rankings.</p>
            <div className="mt-3">
                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">Speed Optimization</p>
                </div>

                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">Core Web Vitals</p>
                </div>

                <div className="flex items-center gap-2 w-fit mx-auto">
                    <RiCheckboxBlankCircleFill size={10} className="text-[#ef4444]"/>
                    <p className="text-sm text-gray-400 text-[12px]">Caching Solutions</p>
                </div>
                <button className="bg-[#121417] border border-gray-600 mt-5 p-1 w-50 rounded-lg font-semibold text-sm cursor-pointer hover:bg-[#ef4343] hover:border-[#ef4343]">Learn More</button>
            </div>
        </div>
    </div>

    <div className="relative mt-10">
        <div className="rounded-lg border border-gray-600 shadow-sm  overflow-hidden bg-[#2e181a]">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="p-8">
                    <h3 className="text-2xl md:text-3xl font-bold mb-4 text-[#f04343]">Ready to Start Your Project?</h3>
                    <p className="mb-6 text-sm text-gray-400">Let's discuss your digital needs and create something amazing together. Our team is ready to bring your vision to life with cutting-edge technology and creative design.</p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button className="inline-flex items-center justify-center gap-2 text-sm font-medium h-11 rounded-md px-8 cursor-pointer bg-[#f04343]">Get Free Consultation</button>
                    </div>
                </div>

                <div className="relative h-64 lg:h-80">
                    <img src={serviceImage} alt="" className="absolute inset-0 w-full h-full object-cover rounded-lg" />
                </div>
            </div>
        </div>
    </div>
  </section>
    )
} 

export default Services 