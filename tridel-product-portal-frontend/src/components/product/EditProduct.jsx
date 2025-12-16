import React, { useEffect, useState } from 'react'
import { getProductById, updateProduct } from '../utils/ApiFunctions'
import { Link, useParams } from 'react-router-dom'

const EditProduct = () => {

    const [product, setProduct] = useState({
		photo: null,
		productType: "",
		productName: "",
		description: "",
		productPrice: ""
	})

	const [imagePreview, setImagePreview] = useState("")
	const [successMessage, setSuccessMessage] = useState("")
	const [errorMessage, setErrorMessage] = useState("")
	const { productId } = useParams()

	const handleImageChange = (e) => {
		const selectedImage = e.target.files[0]
		setProduct({ ...product, photo: selectedImage })
		setImagePreview(URL.createObjectURL(selectedImage))
	}

	const handleInputChange = (event) => {
		const { name, value } = event.target
		setProduct({ ...product, [name]: value })
	}

	useEffect(() => {
		const fetchProduct = async () => {
			try {
				const productData = await getProductById(productId)
				setProduct(productData)
				setImagePreview(productData.photo)
			} catch (error) {
				console.error(error)
			}
		}

		fetchProduct()
	}, [productId])

	const handleSubmit = async (e) => {
		e.preventDefault()

		try {
			const response = await updateProduct(productId, product)
			if (response.status === 200) {
				setSuccessMessage("Product updated successfully!")
				const updatedProductData = await getProductById(productId)
				setProduct(updatedProductData)
				setImagePreview(updatedProductData.photo)
				setErrorMessage("")
			} else {
				setErrorMessage("Error updating Product")
			}
		} catch (error) {
			console.error(error)
			setErrorMessage(error.message)
		}
	}

  return (
    <div className="container mt-5 mb-5">
			<h3 className="text-center tridel-color mb-5 mt-5">Edit Product</h3>
			<div className="row justify-content-center">
				<div className="col-md-8 col-lg-6">
					{successMessage && (
						<div className="alert alert-success" role="alert">
							{successMessage}
						</div>
					)}
					{errorMessage && (
						<div className="alert alert-danger" role="alert">
							{errorMessage}
						</div>
					)}
					<form onSubmit={handleSubmit}>
						<div className="mb-3">
							<label htmlFor="productType" className="form-label tridel-color">
								Product Type
							</label>
							<input
								type="text"
								className="form-control"
								id="productType"
								name="productType"
								value={product.productType}
								onChange={handleInputChange}
							/>
						</div>
						<div className="mb-3">
							<label htmlFor="productName" className="form-label tridel-color">
								Product Name
							</label>
							<input
								type="text"
								className="form-control"
								id="productName"
								name="productName"
								value={product.productName}
								onChange={handleInputChange}
							/>
						</div>
						<div className="mb-3">
							<label htmlFor="description" className="form-label ">
								 Description
							</label>
							<input
								type="text"
								className="form-control"
								id="description"
								name="description"
								value={product.description}
								onChange={handleInputChange}
							/>
						</div>
						<div className="mb-3">
							<label htmlFor="productPrice" className="form-label tridel-color">
								Product Price
							</label>
							<input
								type="number"
								className="form-control"
								id="productPrice"
								name="productPrice"
								value={product.productPrice}
								onChange={handleInputChange}
							/>
						</div>

						<div className="mb-3">
							<label htmlFor="photo" className="form-label tridel-color">
								Photo
							</label>
							<input
								required
								type="file"
								className="form-control"
								id="photo"
								name="photo"
								onChange={handleImageChange}
							/>
							{imagePreview && (
								<img
									src={`data:image/jpeg;base64,${imagePreview}`}
									alt="Preview product photo"
									style={{ maxWidth: "400px", maxHeight: "400px" }}
									className="mt-3"
								/>
							)}
						</div>
						<div className="d-grid gap-2 d-md-flex mt-2">
							<Link to={"/existing-products"} className="btn btn-outline-info ml-5">
								Back
							</Link>
							<button type="submit" className="btn btn-outline-warning">
								Edit Product
							</button>
						</div>
					</form>
				</div>
			</div>
		</div>
  )
}

export default EditProduct