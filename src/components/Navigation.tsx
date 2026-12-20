import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useGift } from '../context/GiftContext';

export function Navigation() {
  const { gift } = useGift();
  const [open, setOpen] = useState(false);
  const links = [['Wishes', '#story'], ['Photos', '#memories'], ['Videos', '#videos'], ['Album', '/album'], ['Letter', '/letter']];
  return (
    <header className="site-nav">
      <a className="brand" href="#top" onClick={() => setOpen(false)}><span className="brand-mark">✳</span><span>{gift.recipient.split(' ')[0]}<i>'s Birthday</i></span></a>
      <nav id="primary-navigation" className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">
        {links.map(([label, href]) => href.startsWith('#') ? <a href={href} key={href} onClick={() => setOpen(false)}>{label}</a> : <Link to={href} key={href} onClick={() => setOpen(false)}>{label}</Link>)}
      </nav>
      <button type="button" className="mobile-menu" onClick={() => setOpen(value => !value)} aria-expanded={open} aria-controls="primary-navigation" aria-label={open ? 'Close menu' : 'Open menu'}>{open ? <X /> : <Menu />}</button>
    </header>
  );
}
