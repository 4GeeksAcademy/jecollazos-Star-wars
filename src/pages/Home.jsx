import React, { useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { Card } from "../components/Card";

const Home = () => {
  const { store, dispatch } = useGlobalReducer();

  useEffect(() => {
    const loadData = async () => {
      if (store.people.length === 0) {
        const res = await fetch("https://www.swapi.tech/api/people");
        const data = await res.json();
        dispatch({ type: "set_people", payload: data.results });
      }

      if (store.vehicles.length === 0) {
        const res = await fetch("https://www.swapi.tech/api/vehicles");
        const data = await res.json();
        dispatch({ type: "set_vehicles", payload: data.results });
      }

      if (store.planets.length === 0) {
        const res = await fetch("https://www.swapi.tech/api/planets");
        const data = await res.json();
        dispatch({ type: "set_planets", payload: data.results });
      }
    };

    loadData();
  }, []);

  return (
    <div className="container mt-5">
      <h1 className="text-danger mb-4">Characters</h1>
      <div className="d-flex flex-row overflow-auto mb-5">
        {store.people.map((item) => (
          <Card
            key={item.uid}
            nature="people"
            item={{
              ...item,
              image:
                item.uid === "1"
                  ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769050667/skywalker_nuprh1.avif"
                  : item.uid === "2"
                    ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769050933/C3PO_qvlygr.jpg"
                    : item.uid === "3"
                      ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769051070/R2-D2_pkz0ag.jpg"
                      : item.uid === "4"
                        ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769053837/darth_vader_sl0kp5.jpg"
                        : item.uid === "5"
                          ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769054509/leia_organa_sa0uvx.jpg"
                          : item.uid === "6"
                            ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769054510/owen_lars_qewbeu.jpg"
                            : item.uid === "7"
                              ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769054509/beru_whitesun_htcoxs.jpg"
                              : item.uid === "8"
                                ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769054727/R5-D4_Studio_Shot_uh4jub.jpg"
                                : item.uid === "9"
                                  ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769054727/Biggs_Darklighter_ntrwo0.jpg"
                                  : item.uid === "10"
                                    ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769054726/Obi-Wan_Kenobi_Star_Wars_pjctkc.jpg"
                                    : null,
            }}
          />
        ))}
      </div>

      <h1 className="text-danger mb-4">Vehicles</h1>
      <div className="d-flex flex-row overflow-auto mb-5">
        {store.vehicles.map((item) => (
          <Card
            key={item.uid}
            nature="vehicles"
            item={{
              ...item,
              image:
                item.uid === "4"
                  ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769055204/Sandcrawler_ajs0mh.jpg"
                  : item.uid === "7"
                    ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769056843/X-34_landspeeder_vqcpza.jpg"
                    : item.uid === "6"
                      ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769056840/Luke_s_T-16_skyhopper_ltpl4o.jpg"
                      : item.uid === "8"
                        ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769056843/The_Definitive_Ranking_Of_STAR_WARS_Vehicles_juywhm.jpg"
                        : item.uid === "14"
                          ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769056843/Snow_speeder_qphnck.jpg"
                          : item.uid === "18"
                            ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769057131/AT_AT_zuelsc.jpg"
                            : item.uid === "16"
                              ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769057224/TIE_bomber_lh4gha.jpg"
                              : item.uid === "19"
                                ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769056839/AT-ST_fdeewe.jpg"
                                : item.uid === "20"
                                  ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769056839/A_Twin_Pod_Cloud_Car_patrols_Cloud_City_auhsbk.jpg"
                                  : item.uid === "24"
                                    ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769057313/SAIL_ydpfkj.jpg"
                                    : null,
            }}
          />
        ))}
      </div>

      <h1 className="text-danger mb-4">Planets</h1>
      <div className="d-flex flex-row overflow-auto mb-5">
        {store.planets.map((item) => (
          <Card
            key={item.uid}
            nature="planets"
            item={{
              ...item,
              image:
                item.uid === "1"
                  ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769110383/tatooine_i8kjnh.jpg"
                  : item.uid === "2"
                    ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769110360/alderan_kunarb.jpg"
                    : item.uid === "3"
                      ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769110384/yavin_prime_zg2wav.jpg"
                      : item.uid === "4"
                        ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769110376/Hoth_1_wbnsyw.jpg"
                        : item.uid === "5"
                          ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769110367/dagobah_m0cq1b.jpg"
                          : item.uid === "6"
                            ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769110361/bespin_hutpqp.jpg"
                            : item.uid === "7"
                              ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769110373/endor_cpxp97.jpg"
                              : item.uid === "8"
                                ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769110380/naboo_f02l1f.jpg"
                                : item.uid === "9"
                                  ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769110372/descarga_gfsjdf.jpg"
                                  : item.uid === "10"
                                    ? "https://res.cloudinary.com/drnsgjgvm/image/upload/v1769110377/Kamino_f1tmdg.jpg"
                                    : null
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
