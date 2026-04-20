/* eslint-disable react/no-unknown-property */
// import { useEffect } from "react";
import { useAppContext } from "@/Context";
import { Link } from "react-router-dom";
import styles from "./../Visite.module.scss";

function Herbier() {
  const {
    setGoHome,
    setVisiteHerbier,
    goHome,
    clickToVisitIsClicked,
    resetAllStates,
  } = useAppContext();

  const backToHome = () => {
    setGoHome(true);
    setVisiteHerbier(false);
    resetAllStates();
  };

  return (
    <div className={`${styles.main}`}>
      <div className={styles.close__btn} onClick={backToHome}>
        <svg
          width="33"
          height="33"
          viewBox="0 0 33 33"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M16.5 13.9991L29.9805 0.516214C30.3246 0.172071 30.7796 0 31.2321 0C32.1844 0 33 0.763713 33 1.7655C33 2.22043 32.8279 2.673 32.4838 3.0195L19.0009 16.5L32.4814 29.9805C32.8279 30.327 33 30.7796 33 31.2321C33 32.2386 32.1774 33 31.2321 33C30.7796 33 30.3246 32.8279 29.9805 32.4838L16.5 19.0033L3.0195 32.4838C2.67536 32.8279 2.22043 33 1.76786 33C0.822643 33 0 32.2386 0 31.2321C0 30.7796 0.172071 30.327 0.518571 29.9805L13.9991 16.5L0.516214 3.0195C0.172071 2.673 0 2.22043 0 1.7655C0 0.763713 0.815571 0 1.76786 0C2.22043 0 2.67536 0.172071 3.0195 0.516214L16.5 13.9991Z"
            fill="#202020"
          />
        </svg>
      </div>
      <div className={`${styles.container}`}>
        <div className={styles.title}>
          <h2>L'Herbier</h2>
          <small>
            7/8 personnes - 3 chambres - 90m² - luxe - vue sur la campagne
          </small>
        </div>
        <div className={styles.container__info}>
          <div className={styles.cottage__side}>
            <iframe
              // width="853"
              // height="480"
              src="https://my.matterport.com/show/?m=6HkjWFHHas7&mls=1"
              frameborder="0"
              allowFullScreen
              allow="xr-spatial-tracking"
            ></iframe>
            <div className={styles.container__img}>
              <div className={styles.images}>
                <img
                  src="/images/cottages/herbier/salon.webp"
                  alt="salon-herbier"
                />
              </div>
              <div className={styles.images}>
                <img
                  src="/images/cottages/herbier/chambre.webp"
                  alt="chambre-herbier"
                />
              </div>
            </div>
          </div>
          <div className={styles.info__side}>
            {/* <span className={styles.gradient}></span> */}
            <div className={styles.container__text}>
              <p>
                2 chambres à l&apos;étage : <br />- 1 lit double Queen size{" "}
                <br />- 2 lits simples <br />
                <br />
                1 chambre au rez-de-chaussée : <br />- 2 lits simples Extra :
                <br />
                <br />
                <br />- 1 canapé convertible dans le salon (idéal pour un jeune)
                <br /> <br />
              </p>
              <p>
                👋 Bienvenue dans notre Cottage L'HERBIER, maison de 90m² située
                à moins d'une minute du Lac de la Forêt d'Orient et à quelques
                pas de notre restaurant "Le Belvédère".
              </p>
              <p>
                👨🏼‍🎨 Cottage entièrement rénové avec des équipements modernes et
                décoré dans un style contemporain, vous bénéficiez également
                d'un jardin et d'une terrasse privative avec VUE SUR LA
                CAMPAGNE.
              </p>
              <p>
                🅿 Une place de stationnement gratuit 7/7j est disponible devant
                le logement.
              </p>
              <p>
                🚘 Vous êtes à 20 min en voiture de la ville de Troyes et des
                Magasins d&apos;Usines, et à 15 minutes en voiture seulement du
                Parc NIGLOLAND.
              </p>
              <p>
                🔺 Une caution par empreinte bancaire vous sera demandée à votre
                arrivée, et rendue en intégralité quelques jours après votre
                départ si aucun dégât n&apos;est constaté.
              </p>
              <p>💖 LA MAISON - L'HERBIER 💖</p>
              <p>
                Maison pour 6/8 pers. avec cuisine ouverte sur le salon, salle
                d’eau, WC séparé au rez-de-chaussée, jardin et terrasse privés
                avec VUE SUR LA CAMPAGNE.
              </p>
              <ul>
                <li>
                  🛌 2 chambres à l'étage avec 1 lit 160x200 + 2 lits 90x200 + 1
                  chambre au rez-de-chaussée avec 2 lits 90x200 + 1 canapé-lit
                  dans le salon pour 2 pers.
                </li>
                <li>
                  👉 Une cuisine fonctionnelle avec four, plaque de cuisson à
                  induction, micro-onde, grille-pain, bouilloire, machine à café
                  à filtre, lave-vaisselle et ustensiles de cuisine.
                </li>
                <li>
                  🛀 La salle d&apos;eau dispose d&apos;un WC, d&apos;un
                  radiateur sèche-serviette, un sèche-cheveux et quelques
                  échantillons shampoing/gel-douche en dépannage.
                </li>
                <li>
                  👉 Côté Salon, vous aurez une magnifique télévision 140cm avec
                  NETFLIX GRATUIT, de quoi passer de bon moment en cas de pluie
                  ou lors de vos fins de soirée !
                </li>
                <li>
                  📒 Un Book est à disposition dans notre cottage pour les
                  activités et les informations à savoir.
                </li>
                <li>
                  🙂 Climatisation / Chauffage inclus en fonction de la saison
                </li>
              </ul>
              <p>
                👶 Lit bébé et chaise haute UNIQUEMENT SUR DEMANDE - linge et
                couette non fournis - merci nous contacter par message avant
                votre arrivée.
              </p>
              <p>❗CE QUE NOUS FOURNISSONS ❗</p>
              <ul>
                <li>
                  🧽 Kit cuisine avec torchon, éponge, liquide vaisselle, sac
                  poubelle, fonds d&apos;épicerie
                </li>
                <li>🛀 Echantillon de savon en dépannage uniquement</li>
                <li>
                  🧻 2 à 3 rouleaux de papiers toilettes en dépannage uniquement
                  - pensez à ramener le vôtre !
                </li>
                <li>🧺 Le linge de lit et les serviettes de bain</li>
                <li>
                  👉 Lave-linge avec échantillon de lessive + planche à repasser
                  + fer à repasser + étendoir
                </li>
                <li>
                  🍖 Barbecue à charbon durant la belle saison uniquement -
                  merci de rapporter votre propre charbon de bois et de nettoyer
                  la grille après chaque utilisation.
                </li>
                <li>
                  ☕️ Filtre pour la machine à café - pensez à ramener votre
                  café moulu !
                </li>
              </ul>
              <p>
                🛒Tous les commerces se situent à 5 minutes en voiture dans le
                village de Lusigny-Sur-Barse. L&apos;arrivée s&apos;effectue à
                partir de 16h00 jusque 22h00 au sein de notre restaurant Le
                Belvédère. Pour les demandes d&apos;arrivées anticipées, merci
                de nous contacter directement.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.container__visite}>
        <Link
          to="https://les-cottages-du-belvedere.amenitiz.io/fr/booking/room"
          target="_blank"
          className={styles.visite}
        >
          <span>Réserver</span>
        </Link>
      </div>
    </div>
  );
}

export default Herbier;
