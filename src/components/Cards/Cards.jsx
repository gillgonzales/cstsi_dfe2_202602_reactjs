import { Link } from "react-router";
import thumbImage from "../../assets/img/cards-thumbnail.jpg"
import VideoCard from "../VideoCard/VideoCard";

export const Cards = ({ item }) => {
  const srcMedia = item?.medias?.length > 0
    ? item.medias[0]?.source
    : thumbImage;

  return (
    <div className="card-container">
      <Link className="card-link" to={`/produto/${item.id}`}>
        <div className="card-main">
          <h3>{item.nome}</h3>
          <div className="card-image">
            {item?.medias?.length > 0 && item?.medias[0].type === 'video'
              ? <VideoCard url={srcMedia} />
              : <img src={srcMedia} />
            }
          </div>
          <h4>
            R$ {item.preco}
          </h4>
          <p className="truncate shrink-0 px-2 text-center text-sm leading-normal text-neutral-950 md:text-base">
            {item.descricao}
          </p>
        </div>
      </Link>
    </div>
  );
};
