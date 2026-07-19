import { Card, Typography, Spin, Alert, Image, Row, Col } from "antd";

import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from "react";
import { useProduct } from "../hooks/useProduct";

const { Title, Paragraph } = Typography;

export default function Product() {
  const { id } = useParams();

  const navigate = useNavigate();

  const { data, isLoading, error, isError } = useProduct(id);

  useEffect(() => {
    if (error?.response?.status === 404) {
      navigate("/");
    }
  }, [error, navigate]);

  if (isLoading) {
    return (
      <div style={{ textAlign: "center", marginTop: 100 }}>
        <Spin size="large" />
      </div>
    );
  }

  if (isError) {
    return <Alert type="error" message="Ошибка загрузки товара" />;
  }

  return (
    <Row justify="center" style={{ padding: 40 }}>
      <Col xs={24} md={18} lg={14}>
        <Card>
          <Row gutter={32}>
            <Col span={10}>
              <Image src={data.image} alt={data.title} />
            </Col>

            <Col span={14}>
              <Title level={2}>{data.title}</Title>

              <Title level={3}>${data.price}</Title>

              <Paragraph>{data.description}</Paragraph>

              <Paragraph>
                <b>Категория:</b> {data.category}
              </Paragraph>

              <Paragraph>
                <b>Рейтинг:</b> {data.rating.rate}
              </Paragraph>

              <Paragraph>
                <b>Количество оценок:</b> {data.rating.count}
              </Paragraph>
            </Col>
          </Row>
        </Card>
      </Col>
    </Row>
  );
}
