import React from 'react'
import { Link } from 'react-router-dom'
import { Card, Col } from 'react-bootstrap'

const ProductCard = ({ product }) => {
  return (
    
    <Col key={product.id} className="mb-4" xs={12}>
			<Card>
				<Card.Body className="d-flex flex-wrap align-items-center">
					<div className="flex-shrrink-0 mr-3 mb-3 mb-md-0">
						
							<Card.Img
								variant="top"
								src={`data:image/png;base64, ${product.photo}`}
								alt="Product Photo"
								style={{ width: "100%", maxWidth: "200px", height: "auto" }}
								loading="lazy"
							/>
						
					</div>
					<div className="flex-grow-1 ml-3 px-5">
						<Card.Title className='tridel-color'>{product.productType}</Card.Title> 
						<Card.Text className="fw-bold">{product.productName}</Card.Text>
						<Card.Text >{product.description}</Card.Text>
                        <Card.Title className='product-price'>AED {product.productPrice}</Card.Title>						
					</div>
                    
					
				</Card.Body>
			</Card>
            
		</Col>
  )
}

export default ProductCard