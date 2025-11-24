import InstagramIcon from '@mui/icons-material/Instagram';
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import LinkedinIcon from '@mui/icons-material/LinkedIn';
import '../styles/Footer.css';


const Footer = () => {
  return (
    <div className='footer'>
      
    <div className="socialmedia">
        <InstagramIcon></InstagramIcon>
        <TwitterIcon></TwitterIcon>
        <FacebookIcon></FacebookIcon>
        <LinkedinIcon></LinkedinIcon>
    </div>
       <p> &copy; 2021 pedrotechpizza.com</p>
   
    </div>
  );
};

export default Footer;