import React, {useState} from 'react'

const ProductFilter = ({ data, setFilteredData }) => {

    const [filter, setFilter] = useState("")

	const handleSelectChange = (e) => {
		const selectedType = e.target.value
		setFilter(selectedType)

		const filteredProducts = data.filter((product) =>
			product.productType.toLowerCase().includes(selectedType.toLowerCase())
		)
		setFilteredData(filteredProducts)
	}

	const clearFilter = () => {
		setFilter("")
		setFilteredData(data)
	}

	const productTypes = ["", ...new Set(data.map((product) => product.productType))]

  return (
    <div className="input-group mb-3">
			<span className="input-group-text" id="product-type-filter">
				Filter products by type
			</span>
			<select
				className="form-select"
				aria-label="romm type filter"
				value={filter}
				onChange={handleSelectChange}>
				<option value="">select a product type to filter....</option>
				{productTypes.map((type, index) => (
					<option key={index} value={String(type)}>
						{String(type)}
					</option>
				))}
			</select>
			<button className="btn btn-tridel" type="button" onClick={clearFilter}>
				Clear Filter
			</button>
		</div>
  )
}

export default ProductFilter