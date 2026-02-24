import { RiCheckboxCircleLine } from "@remixicon/react";
import { RiTargetLine } from "@remixicon/react";
import { RiTeamFill  } from "@remixicon/react";
import { RiFlashlightFill } from "@remixicon/react";

const About = () => {
    return (
    <section className="bg-[#090a0b] text-white p-8" id="about">
        <div>
            <div className="mb-4 border border-gray-600 rounded-2xl text-center w-fit px-4 py-1">
                <p className="text-sm text-[#ef4343]">About Us</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                <div className="items-center">
                    <h2 className="text-2xl md:text-4xl  font-bold mb-3">Crafting Digital<span className="block text-[#ef4343]">Experiences for Success</span></h2>
                    <p className="text-gray-400 text-sm" data-aos="fade-down" data-aos-duration="1500">
                        At EasyDesign Tech Ltd., we specialize in creating stunning, high-performance websites and digital solutions tailored to your business needs. With a team of skilled developers and designers, we are committed to delivering innovative and effective web development services that help you stand out in the digital world.
                    </p>
                    <p className="mt-5 text-gray-400 text-sm" data-aos="fade-down" data-aos-duration="1500">
                        Our approach is simple yet effective: we listen to your goals, understand your audience, and deliver a product that not only looks great but also drives results. From bespoke websites to complex web applications, our expertise covers all aspects of digital design and development.
                    </p>

                    <div className="flex flex-col gap-3 mt-5" data-aos="fade-up" data-aos-duration="1500">
                        <div className="flex gap-2 items-center">
                            <RiCheckboxCircleLine className="text-[#ef4343]" />
                            <p className="text-gray-400 text-sm">Stunning, high-performance websites</p>
                        </div>

                        <div className="flex gap-2 items-center">
                            <RiCheckboxCircleLine className="text-[#ef4343]" />
                            <p className="text-gray-400 text-sm">Tailored digital solutions</p>
                        </div>

                        <div className="flex gap-2 items-center">
                            <RiCheckboxCircleLine className="text-[#ef4343]" />
                            <p className="text-gray-400 text-sm">Innovative web development services</p>
                        </div>

                        <div className="flex gap-2 items-center">
                            <RiCheckboxCircleLine className="text-[#ef4343]" />
                            <p className="text-gray-400 text-sm">Results-driven design approach</p>
                        </div>

                        <div className="flex gap-2 items-center">
                            <RiCheckboxCircleLine className="text-[#ef4343]" />
                            <p className="text-gray-400 text-sm">Complete digital transformation</p>
                        </div>
                    </div>

                        <div>
                            <button className="bg-[#ef4343] p-2 rounded-lg w-60 font-semibold text-sm mt-5 cursor-pointer hover:bg-[#d34d4d] transition duration-300">Let's Talk About Your Project</button>
                        </div>
                </div>

                <div className="">
                    <div className="flex gap-4 items-center border border-gray-600 p-5 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300">
                        <div className="border p-2 rounded-[10px] bg-[#412023] text-[#ef4343]">
                        <RiTargetLine />
                        </div>
                        <h4 className="font-semibold">Goal-Oriented Approach <span className="block text-sm text-gray-400 mt-1">We listen to your goals and understand your audience to deliver targeted solutions.</span></h4>
                    </div>

                    <div className="flex gap-4 items-center mt-5 border border-gray-600 p-5 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300">
                        <div className="border p-2 rounded-[10px] bg-[#412023] text-[#ef4343]">
                        <RiFlashlightFill />
                        </div>
                        <h4>Cutting-Edge Technology <span className="block text-sm text-gray-400 mt-1">Using the latest technologies to build sites that help you stand out digitally.</span></h4>
                    </div>

                    <div className="flex gap-4 items-center mt-5 border border-gray-600 p-5 rounded-xl bg-[#191c21] hover:shadow-[-1px_1px_60px_-16px_#ef4343] transition duration-300">
                        <div className="border p-2 rounded-[10px] bg-[#412023] text-[#ef4343]">
                        <RiTeamFill />
                        </div>
                        <h4>Expert Team <span className="block text-sm text-gray-400 mt-1">Skilled developers and designers working collaboratively to bring your vision to life.</span></h4>
                    </div>
                </div>
            </div>
        </div>
    </section>

    )
} 

export default About 