import Link from "next/link";
import { ChevronDown } from "lucide-react";

export function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="footer-main">
        <div className="footer-brand-col">
          <Link className="brand footer-brand" href="/#products">
            jellymin<span>.</span>
          </Link>
          <p>
            Just for little stars — joyful, comfy fashion for boys and girls.
          </p>
        </div>

        <details className="footer-group" open>
          <summary>
            Shop <ChevronDown size={15} />
          </summary>
          <div className="footer-links">
            <Link href="/collections/boys">Boys Collection</Link>
            <Link href="/collections/girls">Girls Collection</Link>
            <Link href="/search">New Arrivals</Link>
            <Link href="/#ages">Filter by Age</Link>
            <Link href="/account">Account &amp; Order Status</Link>
            <Link href="/checkout-review">Bag &amp; Checkout</Link>
          </div>
        </details>

        <details className="footer-group" open>
          <summary>
            Policies &amp; Care <ChevronDown size={15} />
          </summary>
          <div className="footer-links">
            <Link href="/privacy-policy">
              Privacy Policy
            </Link>
            <p>Free Shipping on orders above ₹999</p>
            <p>100% Comfy Skin-Safe Fabrics</p>
          </div>
        </details>

        <details className="footer-group" open>
          <summary>
            Contact <ChevronDown size={15} />
          </summary>
          <div className="footer-links">
            <p>Email: hello@jellymin.in</p>
            <p>Instagram · Pinterest · YouTube</p>
          </div>
        </details>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Jellymin. Just for little stars.</span>
        <span>Boys &amp; Girls Storefront · Powered by Shopify</span>
      </div>
    </footer>
  );
}
