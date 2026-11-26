import facebook from "../../../assets/facebook.png";
import instagram from "../../../assets/instagram.png";
import linkedin from "../../../assets/linkedin.png";
import youtube from "../../../assets/youtube.png";
import "./footer.css";

export default function Footer(){
  return (
    <footer className="bg-sky-100">
      <div className="container mx-auto px-4 py-8 flex justify-between">
        <div className="contact-footer-info">
          <h3>Email : MedLifeDM@gmail.com</h3>
          <h3>Téléphone : +216 ** *** ***</h3>
          <h3>Copyright © 2025 MedLife</h3>
        </div>
        <div>
          <h4 className="reseau">Réseaux Sociaux</h4>
          <div className="flex gap-3 mt-2">
           <img src={facebook} alt="Facebook" className="h-8 w-8" />
            <img src={instagram} alt="Instagram" className="h-8 w-8" />
            <img src={linkedin} alt="LinkedIn" className="h-8 w-8" />
            <img src={youtube} alt="YouTube" className="h-8 w-8" />
          </div>
        </div>
      </div>
    </footer>
  );
}