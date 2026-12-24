const Links = ({link}) => {
    return (
       <li><a href={link.path}>{link.route}</a></li>
    );
};

export default Links;