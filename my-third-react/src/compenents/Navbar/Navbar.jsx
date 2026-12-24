import Link from './Link'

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

const Navbar = () => {
  return (
    <nav className='flex my-6 mx-20 justify-between'>
      <h2>My Nav</h2>
      <ul className='flex gap-6'>
        {navLinks.map(link => <Link key={link.id} link={link}></Link>)}
      </ul>
      <button>Sign In</button>
    </nav>
  );
};

export default Navbar;