import React, { useState, useEffect } from 'react'
import { getProductTypes } from '../utils/ApiFunctions'
import { useAuth } from '../auth/AuthProvider'

const ProductTypeSelector = ({ handleProductInputChange, newProduct }) => {

	const { user } = useAuth()
    const [productTypes, setProductTypes] = useState([""])
	const [showNewProductTypeInput, setShowNewProductTypeInput] = useState(false)
	const [newProductType, setNewProductType] = useState("")

	useEffect(() => {
		getProductTypes().then((data) => {
			setProductTypes(data)
		})
	}, [])

	const handleNewProductTypeInputChange = (e) => {
		setNewProductType(e.target.value)
	}

	const handleAddNewProductType = () => {
		if (newProductType !== "") {
			setProductTypes([...productTypes, newProductType])
			setNewProductType("")
			setShowNewProductTypeInput(false)
		}
	}
    
	const isAdmin = Array.isArray(user?.roles) ? user.roles.includes("ROLE_ADMIN") : user?.roles === "ROLE_ADMIN"

  return (
    <>
        {productTypes.length > 0 && (
				<div>
					<select
						required
						className="form-select"
						name="productType"
						onChange={(e) => {
							if (e.target.value === "Add New") {
								setShowNewProductTypeInput(true)
							} else {
								handleProductInputChange(e)
							}
						}}
						value={newProduct.productType}>
						<option value="">Select a product type</option>
						{isAdmin && <option value={"Add New"}>Add New</option>}
						{productTypes.map((type, index) => (
							<option key={index} value={type}>
								{type}
							</option>
						))}
					</select>
					{showNewProductTypeInput && (
						<div className="mt-2">
							<div className="input-group">
								<input
									type="text"
									className="form-control"
									placeholder="Enter New Product Type"
									value={newProductType}
									onChange={handleNewProductTypeInputChange}
								/>
								<button className="btn btn-tridel" type="button" onClick={handleAddNewProductType}>
									Add
								</button>
							</div>
						</div>
					)}
				</div>
			)}
   

    </>
  )
}

export default ProductTypeSelector