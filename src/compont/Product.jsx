import { Col } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import "../style/Product.css"

function Product({ menu }) {
  return (
    <Col xs={6} sm={6} md={4} lg={3} className="mb-4">
      <Card className="shadow-sm h-100 product-card">
        <Card.Img
          variant="top"
          src={`/assets/${menu.category.nama.toLowerCase()}/${menu.gambar}`}
          alt={menu.nama}
          className="product-img"
        />
        <Card.Body className="d-flex flex-column justify-content-between">
          <div>
            <Card.Title className="fw-semibold text-center text-disini">
              {menu.nama}
            </Card.Title>
            <Card.Text className="text-center text-muted harga-disini">
              Rp. {menu.harga.toLocaleString("id-ID")}
            </Card.Text>
          </div>
          <Button variant="warning" className="mt-2 w-100 btn-coklat-susu">
            Beli
          </Button>
        </Card.Body>
      </Card>
    </Col>
  );
}

export default Product;
