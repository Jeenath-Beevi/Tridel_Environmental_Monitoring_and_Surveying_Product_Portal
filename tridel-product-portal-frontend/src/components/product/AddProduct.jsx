import React, { useState } from 'react'
import { addProduct } from "../utils/ApiFunctions"
import ProductTypeSelector from "../common/ProductTypeSelector"
import { Link } from "react-router-dom"

const AddProduct = () => {

    const [newProduct, setNewProduct] = useState({
		photo: null,
		productType: "",
		productName: "",
		description: "",
		productPrice: ""
	})

    const [successMessage, setSuccessMessage] = useState("")
	const [errorMessage, setErrorMessage] = useState("")
	const [imagePreview, setImagePreview] = useState("")

    const handleProductInputChange = (e) => {
		const name = e.target.name
		let value = e.target.value
		if (name === "productPrice") {
			if (!isNaN(value)) {
				value = parseInt(value)
			} else {
				value = ""
			}
		}
		setNewProduct({ ...newProduct, [name]: value })
	}

	const handleImageChange = (e) => {
		const selectedImage = e.target.files[0]
		setNewProduct({ ...newProduct, photo: selectedImage })
		setImagePreview(URL.createObjectURL(selectedImage))
	}

	const handleSubmit = async (e) => {
		e.preventDefault()
		try {
			const success = await addProduct(newProduct.photo, newProduct.productType, newProduct.productName, newProduct.description, newProduct.productPrice)
			if (success !== undefined) {
				setSuccessMessage("A new product was added successfully !")
				setNewProduct({ photo: null, productType: "", productName: "", description: "", productPrice: "" })
				setImagePreview("")
				setErrorMessage("")
			} else {
				setErrorMessage("Error while adding a new product")
			}
		} catch (error) {
			setErrorMessage(error.message)
		}
		setTimeout(() => {
			setSuccessMessage("")
			setErrorMessage("")
		}, 3000)
	}

  return (
    <>
        <section className="container mt-5 mb-5">
				<h3 className="text-center tridel-color mb-5 mt-5">Add A New Products</h3>
				<div className="row justify-content-center">
					<div className="col-md-8 col-lg-6">
						
						{successMessage && (
							<div className="alert alert-success fade show"> {successMessage}</div>
						)}

						{errorMessage && <div className="alert alert-danger fade show"> {errorMessage}</div>}

						<form onSubmit={handleSubmit}>
							<div className="mb-3">
								<label htmlFor="productType" className="form-label tridel-color">
									Product Type
								</label>
								 <div>
									<ProductTypeSelector
										handleProductInputChange={handleProductInputChange}
										newProduct={newProduct}
									/>
								</div> 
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
								value={newProduct.productName}
								onChange={handleProductInputChange}
							/>
						</div>
						<div className="mb-3">
							<label htmlFor="description" className="form-label tridel-color">
								Description
							</label>
							<input
								type="text"
								className="form-control"
								id="description"
								name="description"
								value={newProduct.description}
								onChange={handleProductInputChange}
							/>
						</div>
							<div className="mb-3">
								<label htmlFor="productPrice" className="form-label tridel-color">
									Product Price
								</label>
								<input
									required
									type="number"
									className="form-control"
									id="productPrice"
									name="productPrice"
									value={newProduct.productPrice}
									onChange={handleProductInputChange}
								/>
							</div>

							<div className="mb-3">
								<label htmlFor="photo" className="form-label tridel-color">
									Product Photo
								</label>
								<input
									required
									name="photo"
									id="photo"
									type="file"
									className="form-control"
									onChange={handleImageChange}
								/>
								{imagePreview && (
									<img
										src={imagePreview}
										alt="Preview product photo"
										style={{ maxWidth: "400px", maxHeight: "400px" }}
										className="mb-3"></img>
								)}
							</div>
							<div className="d-grid gap-2 d-md-flex mt-2">
								<Link to={"/existing-products"} className="btn btn-outline-info">
									Existing Products
								</Link>
								<button type="submit" className="btn btn-outline-tridel ml-5">
									Save Products
								</button>
							</div>
						</form>
					</div>
				</div>
			</section>


    </>
  )
}

export default AddProduct