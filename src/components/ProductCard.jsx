import { Card } from "antd";
import { useNavigate } from "react-router-dom";

const { Meta } = Card;

export default function ProductCard({ product }) {
  const navigate = useNavigate();

  return (
    <Card
      hoverable
      onClick={() => navigate(`/product/${product.id}`)}
      cover={
        <img
          src={product.image}
          alt={product.title}
          style={{
            height: 220,
            objectFit: "contain",
            padding: 20,
          }}
        />
      }
    >
      <Meta
        title={product.title}
        description={
          <>
            <p
              style={{
                overflow: "hidden",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                marginBottom: 12,
              }}
            >
              {product.description}
            </p>

            <h3 style={{ margin: 0 }}>${product.price}</h3>
          </>
        }
      />
    </Card>
  );
}
