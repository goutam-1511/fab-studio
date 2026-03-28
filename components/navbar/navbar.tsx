"use client";

import Arrow from "@/public/icons/arrow";
import { useEffect, useState } from "react";

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY >10);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div>
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
        ${scrolled ? "bg-neutral-800 shadow-md py-2" : "bg-transparent py-4"}
      `}>
  <nav aria-label="Global" className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8">
    <div className="flex lg:flex-1">
      <a href="#" className="-m-1.5 p-1.5">
        <span className="sr-only">Your Company</span>
        <img src="/assets/image/logo.png" alt="" className="w-16 h-auto md:w-32 sm:w-20" />
        {/* <img src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500" alt="" className="h-8 w-auto" /> */}
      </a>
    </div>
    <div className="flex lg:hidden">
      <button type="button" command="show-modal" commandfor="mobile-menu" className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-400">
        <span className="sr-only">Open main menu</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" data-slot="icon" aria-hidden="true" className="size-6">
          <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
    <el-popover-group className="hidden lg:flex lg:gap-x-12">
      <a href="#" className="text-xl/6 font-semibold text-white">Home</a>
      <a href="#" className="text-xl/6 font-semibold text-white">About</a>
      <a href="#" className="text-xl/6 font-semibold text-white">Project</a>
    </el-popover-group>
    <div className="hidden lg:flex ml-10 lg:justify-end">
      <a href="#" className="flex item-center text-xl/6 font-semibold text-black bg-white py-4 px-6 rounded-[15]">Get in touch <span aria-hidden="true" className='py-1 px-3 rounded-[8] ml-2 inline-block line-height bg-[var(--brand-color)] text-[var(--color-text)] mt-[-2]'> <Arrow/> </span></a>
    </div>
  </nav>
  <el-dialog>
    <dialog id="mobile-menu" className="backdrop:bg-transparent lg:hidden">
      <div tabIndex="0" className="fixed inset-0 focus:outline-none">
        <el-dialog-panel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-gray-900 p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-100/10">
          <div className="flex items-center justify-between">
            <a href="#" className="-m-1.5 p-1.5">
              <span className="sr-only">Your Company</span>
              <img src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500" alt="" className="h-8 w-auto" />
            </a>
            <button type="button" command="close" commandfor="mobile-menu" className="-m-2.5 rounded-md p-2.5 text-gray-400">
              <span className="sr-only">Close menu</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" data-slot="icon" aria-hidden="true" className="size-6">
                <path d="M6 18 18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-white/10">
              <div className="space-y-2 py-6">
                <a href="#" className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-white hover:bg-white/5">Home</a>
                <a href="#" className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-white hover:bg-white/5">About</a>
                <a href="#" className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-white hover:bg-white/5">Project</a>
              </div>
              <div className="py-6">
                <a href="#" className="-mx-3 block rounded-lg px-3 py-2.5 text-base/7 font-semibold text-white hover:bg-white/5">Log in <span aria-hidden="true">&rarr;</span></a>
              </div>
            </div>
          </div>
        </el-dialog-panel>
      </div>
    </dialog>
  </el-dialog>
</header>
    </div>
  )
}

export default Navbar
