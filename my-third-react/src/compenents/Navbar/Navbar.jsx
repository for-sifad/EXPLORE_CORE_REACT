import { Menu, X } from 'lucide-react';
import Link from './Link'
import { useState } from 'react';

const navLinks = [
  {
    id: 1,
    route: "Home",
    path: "/",
  },
  {
    id: 2,
    route: "About",
    path: "/about",
  },
  {
    id: 3,
    route: "Services",
    path: "/services",
  },
  {
    id: 4,
    route: "Blog",
    path: "/blog",
  },
  {
    id: 5,
    route: "Contact",
    path: "/contact",
  },
];

const links = navLinks.map(link => <Link key={link.id} link={link}></Link>);

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className='flex my-3 mx-8 md:my-6 md:mx-20 justify-between'>
      <h2 className='flex'>
        {
          open ?
            <Menu onClick={() => setOpen(!open)} className='md:hidden' /> :
            <X onClick={() => setOpen(!open)} className='md:hidden' />
        }

        <ul className={`md:hidden z-10 absolute top-10 ${open ? 'opacity-0' : 'opacity-100'} duration-600 transition-all`}>{links}</ul>
        <span className='ml-1'>My Nav.</span>
      </h2>
      <ul className='hidden md:flex gap-6'>
        {links}
      </ul>
      <button>Sign In</button>
    </nav>
  );
};

export default Navbar;