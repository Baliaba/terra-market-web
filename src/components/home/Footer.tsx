export function Footer() {
  return (
    <footer className="border-t border-black/10 dark:border-white/10 py-10 mt-20" aria-labelledby="footer-title">
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 md:grid-cols-4 gap-6 text-sm text-zinc-700 dark:text-zinc-300">
        <div>
          <div id="footer-title" className="text-black dark:text-white font-semibold mb-3">TerraMarket</div>
          <p>Les récoltes locales, livrées chez vous.</p>
        </div>
        <div>
          <div className="text-black dark:text-white font-medium mb-2">Liens rapides</div>
          <ul className="grid gap-1">
            <li><a href="#services" className="hover:text-black dark:hover:text-white">Services</a></li>
            <li><a href="#fonctionnement" className="hover:text-black dark:hover:text-white">Fonctionnement</a></li>
            <li><a href="#temoignages" className="hover:text-black dark:hover:text-white">Témoignages</a></li>
            <li><a href="#faq" className="hover:text-black dark:hover:text-white">FAQ</a></li>
          </ul>
        </div>
        <div>
          <div className="text-black dark:text-white font-medium mb-2">Légal</div>
          <ul className="grid gap-1">
            <li><a href="#" className="hover:text-black dark:hover:text-white">Mentions légales</a></li>
            <li><a href="#" className="hover:text-black dark:hover:text-white">Politique de confidentialité</a></li>
          </ul>
        </div>
        <div>
          <div className="text-black dark:text-white font-medium mb-2">Réseaux</div>
          <div className="flex gap-3">
            <a href="#" aria-label="Twitter" className="hover:text-black dark:hover:text-white">X</a>
            <a href="#" aria-label="Instagram" className="hover:text-black dark:hover:text-white">IG</a>
            <a href="#" aria-label="LinkedIn" className="hover:text-black dark:hover:text-white">in</a>
          </div>
        </div>
      </div>
    </footer>
  );
}


