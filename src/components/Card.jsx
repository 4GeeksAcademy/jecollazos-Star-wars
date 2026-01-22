import React from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Card = ({ item, nature }) => {
  const { store, dispatch } = useGlobalReducer();

  const isFavorite = store.favorites.some(
    (fav) => fav.uid === item.uid && fav.nature === nature
  );

  const handleFavorite = () => {
    if (!isFavorite) {
      dispatch({
        type: "add_favorite",
        payload: { ...item, nature },
      });
    }
  };

  const imageUrl =
    item.image ||
    "https://via.placeholder.com/400x200?text=Star+Wars";

  return (
    <div className="card me-3" style={{ minWidth: "18rem" }}>
      {/* ESPACIO DE IMAGEN */}
      <div style={{
        height: "200px",
        width: "100%",
        overflow: "hidden",
      }}>

        <img
          src={imageUrl}
          alt={item.name}
          className="w-100 h-100"
          style={{
            objectFit: "cover",
            objectPosition: "center",
          }}
          loading="lazy"
        />
      </div>

      <div className="card-body">
        <h5 className="card-title">{item.name}</h5>

        <div className="d-flex justify-content-between">
          <Link
            to={`/details/${nature}/${item.uid}`}
            className="btn btn-outline-primary"
          >
            Learn more
          </Link>

          <button
            className={`btn ${isFavorite ? "btn-warning" : "btn-outline-warning"
              }`}
            onClick={handleFavorite}
            disabled={isFavorite}
          >
            ❤️
          </button>
        </div>
      </div>
    </div>
  );
};
