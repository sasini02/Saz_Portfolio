import { contact } from "@/data/portfolio";
import { SocialLinks } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-icons">
        <SocialLinks size={20} />
      </div>
      <p>
        {contact.footer} · {new Date().getFullYear()}
      </p>
    </footer>
  );
}
