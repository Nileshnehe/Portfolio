import React from 'react'

const Navbar = () => {
    return (
        <nav className='w-full fixed  flex justify-center mb-10'>

            <div className='w-full max-w-6xl flex justify-between items-center px-6 text-[#F5F5F5]'>
                {/* Logo  */}
                <div className='w-10 h-10 rounded-full overflow-hidden'><img className='w-full h-full object-cover' src="https://plus.unsplash.com/premium_photo-1747851576159-8d483776648d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" /></div>

                {/* menu-section */}
                <div className=' flex justify-between items-center  py-3'>
                    <ul className='flex gap-6 bg-[#17181a]  px-20 py-3 rounded-full cursor-pointer'>

                        <li className="group relative overflow-hidden h-6 cursor-pointer">

                            {/* Original Text */}
                            <span className="block text-white transition-transform duration-300 group-hover:-translate-y-full">
                                Home
                            </span>

                            {/* Hover Text */}
                            <span className="absolute font-medium left-0 top-0 block text-[#ff4400] translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                                Home
                            </span>

                        </li>

                        <li className="group relative overflow-hidden h-6 cursor-pointer">

                            {/* Original Text */}
                            <span className="block text-white transition-transform duration-300 group-hover:-translate-y-full">
                                Services
                            </span>

                            {/* Hover Text */}
                            <span className="absolute font-medium left-0 top-0 block text-[#ff4400] translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                                Services
                            </span>

                        </li>

                        <li className="group relative overflow-hidden h-6 cursor-pointer">

                            {/* Original Text */}
                            <span className="block text-white transition-transform duration-300 group-hover:-translate-y-full">
                                About
                            </span>

                            {/* Hover Text */}
                            <span className="absolute font-medium left-0 top-0 block text-[#ff4400] translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                                About
                            </span>

                        </li>


                        <li className="group relative overflow-hidden h-6 cursor-pointer">

                            {/* Original Text */}
                            <span className="block text-white transition-transform duration-300 group-hover:-translate-y-full">
                                Skills
                            </span>

                            {/* Hover Text */}
                            <span className="absolute font-medium left-0 top-0 block text-[#ff4400] translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                                Skills
                            </span>

                        </li>

                        <li className="group relative overflow-hidden h-6 cursor-pointer">

                            {/* Original Text */}
                            <span className="block text-white transition-transform duration-300 group-hover:-translate-y-full">
                                Projects
                            </span>

                            {/* Hover Text */}
                            <span className="absolute font-medium left-0 top-0 block text-[#ff4400] translate-y-full transition-transform duration-300 group-hover:translate-y-0">
                                Projects
                            </span>

                        </li>

                    </ul>
                </div>

                {/* button */}
                <div className="button "><button>Let's Talk</button></div>
            </div>
        </nav>
    )
}

export default Navbar