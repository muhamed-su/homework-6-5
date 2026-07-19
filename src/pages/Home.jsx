import { Alert, Col, Row, Spin, Typography } from "antd";
import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/ProductCard";

const { Title } = Typography;

export default function Home() {
  const { data, isLoading, isError } = useProducts();

  if (isLoading)
    return (
      <div style={{ textAlign: "center", marginTop: 100 }}>
        <Spin size="large" />
      </div>
    );

  if (isError)
    return <Alert type="error" message="Не удалось загрузить товары" />;

  return (
    <div style={{ padding: 40 }}>
      <Title level={2}>Каталог товаров</Title>

      <Row gutter={[24, 24]}>
        {data.map((product) => (
          <Col xs={24} sm={12} md={8} lg={6} key={product.id}>
            <ProductCard product={product} />
          </Col>
        ))}
      </Row>
    </div>
  );
}
