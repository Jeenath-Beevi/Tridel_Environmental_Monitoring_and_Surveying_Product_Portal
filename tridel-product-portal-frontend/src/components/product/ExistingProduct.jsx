import React, { useEffect, useState } from "react"
import { deleteProduct, getAllProducts } from "../utils/ApiFunctions"
import { Col, Row } from "react-bootstrap"
import { FaEdit, FaEye, FaPlus, FaTrashAlt } from "react-icons/fa"
import ProductFilter from "../common/ProductFilter"
import ProductPaginator from "../common/ProductPaginator"
import { Link } from "react-router-dom"

const ExistingProduct = () => {
    const [products, setProducts] = useState([{ id: "", productType: "", productPrice: "" }])
	const [currentPage, setCurrentPage] = useState(1)
	const [productsPerPage] = useState(4)
	const [isLoading, setIsLoading] = useState(false)
	const [filteredProducts, setFilteredProducts] = useState([{ id: "", productType: "", productPrice: "" }])
	const [selectedProductType, setSelectedProductType] = useState("")
	const [errorMessage, setErrorMessage] = useState("")
	const [successMessage, setSuccessMessage] = useState("")

	useEffect(() => {
		fetchProducts()
	}, [])

	const fetchProducts = async () => {
		setIsLoading(true)
		try {
			const result = await getAllProducts()
			setProducts(result)
			setIsLoading(false)
		} catch (error) {
			setErrorMessage(error.message)
			setIsLoading(false)
		}
	}

	useEffect(() => {
		if (selectedProductType === "") {
			setFilteredProducts(products)
		} else {
			const filteredProducts = products.filter((product) => product.productType === selectedProductType)
			setFilteredProducts(filteredProducts)
		}
		setCurrentPage(1)
	}, [products, selectedProductType])

	const handlePaginationClick = (pageNumber) => {
		setCurrentPage(pageNumber)
	}

	const handleDelete = async (productId) => {
		try {
			const result = await deleteProduct(productId)
			if (result === "") {
				setSuccessMessage(`Product No ${productId} was deleted`)
				fetchProducts()
			} else {
				console.error(`Error deleting product : ${result.message}`)
			}
		} catch (error) {
			setErrorMessage(error.message)
		}
		setTimeout(() => {
			setSuccessMessage("")
			setErrorMessage("")
		}, 3000)
	}

	const calculateTotalPages = (filteredProducts, productsPerPage, products) => {
		const totalProducts = filteredProducts.length > 0 ? filteredProducts.length : products.length
		return Math.ceil(totalProducts / productsPerPage)
	}

	const indexOfLastProduct = currentPage * productsPerPage
	const indexOfFirstProduct = indexOfLastProduct - productsPerPage
	const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct)

  return (
    <>
    <div className="container col-md-8 col-lg-6">
				{successMessage && <p className="alert alert-success mt-5">{successMessage}</p>}

				{errorMessage && <p className="alert alert-danger mt-5">{errorMessage}</p>}
	</div>

			{isLoading ? (
				<p>Loading existing products</p>
			) : (
				<>
					<section className="mt-5 mb-5 container">
						<div className="d-flex justify-content-between mb-3 mt-5">
							<h2 className="tridel-color">Existing Products</h2>
						</div>

						<Row>
							<Col md={6} className="mb-2 md-mb-0">
								<ProductFilter data={products} setFilteredData={setFilteredProducts} />
							</Col>

							<Col md={6} className="d-flex justify-content-end">
								<Link className="tridel-color" to={"/add-product"}>
									<FaPlus /> Add Product
								</Link>
							</Col>
						</Row>

						<table className="table table-bordered table-hover">
							<thead>
								<tr className="text-center">
									<th>ID</th>
									<th>Product Type</th>
									<th>Product Name</th>
									<th>Description</th>
									<th>Product Price</th>
									<th>Actions</th>
								</tr>
							</thead>

							<tbody>
								{currentProducts.map((product) => (
									<tr key={product.id} className="text-center">
										<td>{product.id}</td>
										<td>{product.productType}</td>
										<td>{product.productName}</td>
										<td>{product.description}</td>
										<td>{product.productPrice}</td>
										<td className="text-center align-middle gap-3">
											<div className="d-flex justify-content-center align-items-center gap-3">
												<Link to={`/edit-product/${product.id}`}>
													<span className="text-primary">
														<FaEye />
													</span> 
												</Link>
												<Link to={`/edit-product/${product.id}`}>
													<span className="text-warning">
														<FaEdit />
													</span>
												</Link>
																						
												<button
													className="border-0 bg-transparent text-danger p-0"
													onClick={() => handleDelete(product.id)}>
													<FaTrashAlt />
												</button>
											</div>
										</td>
									</tr>
								))}
							</tbody>
						</table>
						<ProductPaginator
							currentPage={currentPage}
							totalPages={calculateTotalPages(filteredProducts, productsPerPage, products)}
							onPageChange={handlePaginationClick}
						/>
						<Link to={'/admin'} className="btn btn-outline-tridel ml-5">Back</Link>
					</section>
				</>
			)}
    </>
  )
}

export default ExistingProduct
