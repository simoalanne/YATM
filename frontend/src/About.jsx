import "./About.css";
import { useTheme } from "@emotion/react";

const About = () => {
  const theme = useTheme();

  // bgcolor and text color are inverted based on theme
  const containerName =
    theme.palette.mode === "light" ? "lightInfoContainer" : "darkInfoContainer";
  const sectionName =
    theme.palette.mode === "light" ? "lightInfoSection" : "darkInfoSection";

  return (
    <div className={containerName}>
      <div className={sectionName}>
        <h3>Tekijä: Simo Alanne</h3>
      </div>
      <div className={sectionName}>
        <h3>Käyttöohjeet:</h3>
        <p>
          Sovelluksessa on 3 eri näkymää sekä avautuva sivupalkki asetuksille.
          <br />
          <br />
          <strong>Tehtävät:</strong> Täällä voit lisätä, muokata ja poistaa
          tehtäviä. Lisäksi voit lisätä ja poistaa tägejä sovelluksesta sekä
          suodattaa tehtäviä tägien perusteella. Järjestystä voi muuttaa
          tehtävästä löytyvien nuolien avulla.
          <br />
          <br />
          <strong>Tilastot:</strong> Täällä voit tarkastella erilaisia tilastoja
          tehtävistäsi. Voit tarkastella tehtävien ja tägien aktiivisia aikoja
          tai tarkastella tehtävien aktiivisuusintervalleja.
          <br />
          <br />
          <strong>Tietoa:</strong> Täällä voit lukea lisätietoja sovelluksesta.
          Olet tässä näkymässä juuri nyt.
          <br />
          <br />
          <strong>Asetukset:</strong> Täällä voit vaihtaa sovelluksen teemaa ja
          vaihtaa vaihtoehtoiseen moodiin, jossa vain yksi tehtävä voi olla
          kerrallaan aktiivisena.
        </p>
      </div>
    </div>
  );
};

export default About;
