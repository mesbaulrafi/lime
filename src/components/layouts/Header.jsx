import React, { useState, useEffect } from 'react'
import Container from '../Container'
import Images from '../Images'
import Logo from '/src/assets/logo.png'
import UsFlag from '/src/assets/usFlag.png'
import Button from '../Button'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { IoMdMenu, IoMdClose } from "react-icons/io"

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About us", path: "/about" },
  { label: "Why Lime", path: "#why-lime" },
  { label: "Vehicles", path: "#vehicles" },
  { label: "Advertise", path: "/advertise" },
  { label: "Blog", path: "#blog" },
  { label: "Help", path: "/help" },
]

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // স্মুথ স্ক্রল ফাংশন
  const handleScrollToSection = (e, path) => {
    if (path.startsWith('#')) {
      e.preventDefault()
      setMenuOpen(false)
      if (location.pathname !== '/') {
        navigate(`/${path}`)
        return
      }
      const element = document.querySelector(path)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <div className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#213724b1] shadow-lg backdrop-blur-sm' : 'bg-transparent'}`}>
      <Container>
        <div className='flex items-center justify-between py-[15px]'>

          {/* Left: Logo + Flag */}
          <div className="flex items-center gap-x-6">
            <Link to="/">
              <Images imgSrc={Logo} />
            </Link>
            <Images imgSrc={UsFlag} />
          </div>

          {/* Desktop Nav */}
          <ul className='hidden lg:flex items-center gap-x-7 text-sm'>
            {navLinks.map((link) => (
              <li key={link.label}>
                {link.path.startsWith('#') ? (
                  <a
                    href={link.path}
                    onClick={(e) => handleScrollToSection(e, link.path)}
                    className='hover:opacity-70 transition-opacity duration-300 cursor-pointer text-white'
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    to={link.path}
                    className='hover:opacity-70 transition-opacity duration-300 cursor-pointer text-white'
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Desktop Button */}
          <div className='hidden lg:block'>
            <a href="#download" onClick={(e) => handleScrollToSection(e, '#download')}>
              <Button btnText="Download App" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            className='lg:hidden focus:outline-none text-white'
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <IoMdClose size={28} /> : <IoMdMenu size={28} />}
          </button>

        </div>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <div className={`lg:hidden px-4 pb-5 rounded-b-xl ${scrolled ? 'bg-[#18231a]' : 'bg-black/90'}`}>
            <ul className='flex flex-col gap-y-4 text-sm pt-3'>
              {navLinks.map((link) => (
                <li key={link.label} className='border-b border-white/10 pb-3'>
                  {link.path.startsWith('#') ? (
                    <a
                      href={link.path}
                      onClick={(e) => handleScrollToSection(e, link.path)}
                      className='hover:opacity-70 transition-opacity cursor-pointer text-white block'
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      to={link.path}
                      onClick={() => setMenuOpen(false)}
                      className='hover:opacity-70 transition-opacity cursor-pointer text-white block'
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <a href="#download" onClick={(e) => handleScrollToSection(e, '#download')}>
              <Button className='mt-4 w-full' btnText="Download App" />
            </a>
          </div>
        )}

      </Container>
    </div>
  )
}

export default Header