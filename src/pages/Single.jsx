import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


const peopleImages = {
  "1": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769050667/skywalker_nuprh1.avif",
  "2": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769050933/C3PO_qvlygr.jpg",
  "3": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769051070/R2-D2_pkz0ag.jpg",
  "4": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769053837/darth_vader_sl0kp5.jpg",
  "5": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769054509/leia_organa_sa0uvx.jpg",
  "6": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769054510/owen_lars_qewbeu.jpg",
  "7": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769054509/beru_whitesun_htcoxs.jpg",
  "8": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769054727/R5-D4_Studio_Shot_uh4jub.jpg",
  "9": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769054727/Biggs_Darklighter_ntrwo0.jpg",
  "10": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769054726/Obi-Wan_Kenobi_Star_Wars_pjctkc.jpg"
};

const vehicleImages = {
  "4": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769055204/Sandcrawler_ajs0mh.jpg",
  "7": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769056843/X-34_landspeeder_vqcpza.jpg",
  "6": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769056840/Luke_s_T-16_skyhopper_ltpl4o.jpg",
  "8": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769056843/The_Definitive_Ranking_Of_STAR_WARS_Vehicles_juywhm.jpg",
  "14": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769056843/Snow_speeder_qphnck.jpg",
  "18": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769057131/AT_AT_zuelsc.jpg",
  "16": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769057224/TIE_bomber_lh4gha.jpg",
  "19": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769056839/AT-ST_fdeewe.jpg",
  "20": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769056839/A_Twin_Pod_Cloud_Car_patrols_Cloud_City_auhsbk.jpg",
  "24": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769057313/SAIL_ydpfkj.jpg"
};

const planetImages = {
  "1": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769110383/tatooine_i8kjnh.jpg",
  "2": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769110360/alderan_kunarb.jpg",
  "3": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769110384/yavin_prime_zg2wav.jpg",
  "4": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769110376/Hoth_1_wbnsyw.jpg",
  "5": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769110367/dagobah_m0cq1b.jpg",
  "6": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769110361/bespin_hutpqp.jpg",
  "7": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769110373/endor_cpxp97.jpg",
  "8": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769110380/naboo_f02l1f.jpg",
  "9": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769110382/coruscant_oykq0k.jpg",
  "10": "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769110381/kamino_oykq0k.jpg"
};


const Single = () => {
  const { nature, uid } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    fetch(`https://www.swapi.tech/api/${nature}/${uid}`)
      .then(res => res.json())
      .then(data => setItem(data.result.properties));
  }, [nature, uid]);

  if (!item) return <div className="text-center mt-5">Loading...</div>;

  const imageUrl =
    nature === "people"
      ? peopleImages[uid]
      : nature === "vehicles"
        ? vehicleImages[uid]
        : nature === "planets"
          ? planetImages[uid]
          : null;

  return (
    <div className="container mt-5">

      {/* ---------- card ppal ---------- */}
      <div className="card mb-4 overflow-hidden">
        <div className="row g-0" style={{ minHeight: "420px" }}>
          <div className="col-md-6">
            <img
              src={imageUrl || "https://via.placeholder.com/800x600?text=Star+Wars"}
              alt={item.name}
              className="w-100 h-100"
              style={{ objectFit: "cover" }}
            />
          </div>

          <div className="col-md-6 p-4 d-flex flex-column justify-content-center">
            <h1 className="fw-bold text-uppercase">{item.name}</h1>
            <p className="text-muted mt-3">
              Detailed databank information about {item.name}.
            </p>
          </div>
        </div>
      </div>

      {/* ---------- data card ---------- */}
      <div className="card text-danger">
        <div className="row text-center p-3">

          {nature === "people" && (
            <>
              <div className="col"><h6>Gender</h6><p>{item.gender}</p></div>
              <div className="col"><h6>Height</h6><p>{item.height}</p></div>
              <div className="col"><h6>Mass</h6><p>{item.mass}</p></div>
              <div className="col"><h6>Hair</h6><p>{item.hair_color}</p></div>
              <div className="col"><h6>Eyes</h6><p>{item.eye_color}</p></div>
              <div className="col"><h6>Birth</h6><p>{item.birth_year}</p></div>
            </>
          )}

          {nature === "vehicles" && (
            <>
              <div className="col"><h6>Model</h6><p>{item.model}</p></div>
              <div className="col"><h6>Manufacturer</h6><p>{item.manufacturer}</p></div>
              <div className="col"><h6>Cost</h6><p>{item.cost_in_credits}</p></div>
              <div className="col"><h6>Crew</h6><p>{item.crew}</p></div>
              <div className="col"><h6>Passengers</h6><p>{item.passengers}</p></div>
            </>
          )}

          {nature === "planets" && (
            <>
              <div className="col"><h6>Climate</h6><p>{item.climate}</p></div>
              <div className="col"><h6>Terrain</h6><p>{item.terrain}</p></div>
              <div className="col"><h6>Population</h6><p>{item.population}</p></div>
              <div className="col"><h6>Diameter</h6><p>{item.diameter}</p></div>
              <div className="col"><h6>Gravity</h6><p>{item.gravity}</p></div>
              <div className="col"><h6>Orbital</h6><p>{item.orbital_period}</p></div>
            </>
          )}

        </div>
      </div>
    </div>
  );
};

export default Single;
