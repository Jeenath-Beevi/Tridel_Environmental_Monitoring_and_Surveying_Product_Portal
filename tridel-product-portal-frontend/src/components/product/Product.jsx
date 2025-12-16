import React, { useEffect, useState } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import ProductCard from './ProductCard'
import ProductFilter from '../common/ProductFilter'
import { getAllProducts } from '../utils/ApiFunctions'
import ProductPaginator from '../common/ProductPaginator'

const Product = () => {

    const [data, setData] = useState([])
	const [error, setError] = useState(null)
	const [isLoading, setIsLoading] = useState(false)
	const [currentPage, setCurrentPage] = useState(1)
	const [productsPerPage] = useState(4)
	const [filteredData, setFilteredData] = useState([{ id: "" }])

	useEffect(() => {
		setIsLoading(true)
		getAllProducts()
			.then((data) => {
				setData(data)
				setFilteredData(data)
				setIsLoading(false)
			})
			.catch((error) => {
				setError(error.message)
				setIsLoading(false)
			})
	}, [])
	if (isLoading) {
		return <div>Loading Products.....</div>
	}
	if (error) {
		return <div className=" text-danger">Error : {error}</div>
	}

	const handlePageChange = (pageNumber) => {
		setCurrentPage(pageNumber)
	}

	const totalPages = Math.ceil(filteredData.length / productsPerPage)

	const renderProducts = () => {
		const startIndex = (currentPage - 1) * productsPerPage
		const endIndex = startIndex + productsPerPage
		return filteredData
			.slice(startIndex, endIndex)
			.map((product) => <ProductCard key={product.id} product={product} />)
	}

  return (
    <Container>
			<Row>
				<Col md={6} className="mb-3 mb-md-0">
					<ProductFilter data={data} setFilteredData={setFilteredData} />
				</Col>

				<Col md={6} className="d-flex align-items-center justify-content-end">
					<ProductPaginator
						currentPage={currentPage}
						totalPages={totalPages}
						onPageChange={handlePageChange}
					/>
				</Col>
			</Row>

			<Row>{renderProducts()}</Row>

			<Row>
				<Col md={6} className="d-flex align-items-center justify-content-end">
					<ProductPaginator
						currentPage={currentPage}
						totalPages={totalPages}
						onPageChange={handlePageChange}
					/>
                    
				</Col>
			</Row>
		</Container>

  )
}

export default Product