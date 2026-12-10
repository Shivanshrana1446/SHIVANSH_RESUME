import './WhatsAppButton.css';

const WhatsAppButton = () => (
  <a
    className="whatsapp-contact"
    href="https://wa.me/917986078609?text=Hi%20Shivansh%2C%20let%27s%20schedule%20an%20interview.%20I%20really%20liked%20your%20portfolio%20and%20skills%21"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Message Shivansh on WhatsApp"
    title="Let's talk on WhatsApp"
  >
    <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
      <path d="M12 2a10 10 0 0 0-8.56 15.17L2 22l5-1.31A10 10 0 1 0 12 2Zm0 18.2a8.17 8.17 0 0 1-4.16-1.14l-.3-.18-2.96.77.79-2.88-.2-.31A8.18 8.18 0 1 1 12 20.2Z" />
      <path d="M16.54 14.45c-.25-.13-1.49-.74-1.72-.82-.23-.08-.4-.13-.57.13-.17.25-.65.82-.8.99-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.26-1.49-1.41-1.74-.15-.25-.02-.39.11-.52.12-.11.25-.29.38-.44.12-.14.16-.25.25-.42.08-.17.04-.31-.02-.44-.07-.12-.57-1.38-.78-1.89-.2-.49-.41-.42-.57-.43h-.49c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09s.9 2.43 1.03 2.6c.13.17 1.78 2.72 4.31 3.81.6.26 1.06.41 1.42.53.6.19 1.15.16 1.59.1.48-.07 1.49-.61 1.7-1.2.21-.59.21-1.09.15-1.2-.06-.1-.23-.17-.48-.29Z" />
    </svg>
  </a>
);

export default WhatsAppButton;
