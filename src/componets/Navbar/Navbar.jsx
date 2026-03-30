import React from 'react'

const Navbar = () => {
  return (
    <nav className='w-full fixed  flex justify-center mb-10'>

        <div className='w-full max-w-6xl flex justify-between items-center px-6'>
            {/* Logo  */}
            <div className='w-10 h-10 rounded-full overflow-hidden'><img className='w-full h-full object-cover' src="https://plus.unsplash.com/premium_photo-1747851576159-8d483776648d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" /></div>

            {/* menu-section */}
            <div className=' flex justify-between items-center  py-3'>
                <ul className='flex gap-6 bg-amber-200  px-20 py-3 rounded-full'>
                    <li>Home</li>
                    <li>Services</li>
                    <li>About</li>
                    <li>Skill</li>
                    <li>Projects</li>
            
                </ul>
            </div>  

            {/* button */}
            <div className="button "><button>Let's Talk</button></div>
        </div>
    </nav>
  )
}

export default Navbar