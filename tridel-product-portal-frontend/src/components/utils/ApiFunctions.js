import axios from "axios"

export const api = axios.create({
	baseURL: "http://localhost:8081",
	withCredentials: true
})

export const getHeader = () => {
	const token = localStorage.getItem("token")
	return {
		Authorization: `Bearer ${token}`
		//"Content-Type": "application/json"
	}
}

/* This function adds a new product to the database */
export async function addProduct(photo, productType, productName, description ,productPrice) {
	const formData = new FormData()
	formData.append("photo", photo)
	formData.append("productType", productType)
	formData.append("productName", productName)
	formData.append("description", description)
	formData.append("productPrice", productPrice)

	const response = await api.post("/products/add/new-product", formData,{
		headers: getHeader()
	})

	if (response.status === 201) {
		return true
	} else {
		return false
	}
}

/* This function gets all product types from the database */
export async function getProductTypes() {
	try {
		const response = await api.get("/products/product/types")
		return response.data
	} catch (error) {
		throw new Error("Error fetching product types")
	}
}

/* This function gets all products from the database */
export async function getAllProducts() {
	try {
		const result = await api.get("/products/all-products")
		return result.data
	} catch (error) {
		throw new Error("Error fetching products")
	}
}

/* This function deletes a product by the Id */
export async function deleteProduct(productId) {
	try {
		const result = await api.delete(`/products/delete/product/${productId}`, {
			headers: getHeader()
		})
		return result.data
	} catch (error) {
		throw new Error(`Error deleting product ${error.message}`)
	}
}

/* This function update a product */
export async function updateProduct(productId, productData) {
	const formData = new FormData()
	formData.append("productType", productData.productType)
	formData.append("productName", productData.productName)
	formData.append("description", productData.description)
	formData.append("productPrice", productData.productPrice)
	formData.append("photo", productData.photo)
	const response = await api.put(`/products/update/${productId}`, formData,{
		headers: getHeader()
	})
	return response
	
}
/* This function gets a Product by the id */
export async function getProductById(productId) {
	try {
		const result =await api.get(`/products/product/${productId}`)
		return result.data
	} catch (error) {
		throw new Error(`Error fetching product ${error.message}`)
	}
	
}

/* This function register a new user */
export async function registerUser(registration) {
	try {
		const response = await api.post("/auth/register-user", registration)
		return response.data
	} catch (error) {
		if (error.response && error.response.data) {
			throw new Error(error.response.data)
		} else {
			throw new Error(`User registration error : ${error.message}`)
		}
	}
}

/* This function login a registered user */
export async function loginUser(login) {
	try {
		const response = await api.post("/auth/login", login)
		if (response.status >= 200 && response.status < 300) {
			return response.data
		} else {
			return null
		}
	} catch (error) {
		console.error(error)
		return null
	}
}

/*  This is function to get the user profile */
export async function getUserProfile(userId, token) {
	try {
		const response = await api.get(`users/profile/${userId}`, {
			headers: getHeader()
		})
		return response.data
	} catch (error) {
		throw error
	}
}

/* This isthe function to delete a user */
export async function deleteUser(userId) {
	try {
		const response = await api.delete(`/users/delete/${userId}`, {
			headers: getHeader()
		})
		return response.data
	} catch (error) {
		return error.message
	}
}

/* This is the function to get a single user */
export async function getUser(userId, token) {
	try {
		const response = await api.get(`/users/${userId}`, {
			headers: getHeader()
		})
		return response.data
	} catch (error) {
		throw error
	}
}

/* This is the function to get user bookings by the user id */
// export async function getBookingsByUserId(userId, token) {
// 	try {
// 		const response = await api.get(`/bookings/user/${userId}/bookings`, {
// 			headers: getHeader()
// 		})
// 		return response.data
// 	} catch (error) {
// 		console.error("Error fetching bookings:", error.message)
// 		throw new Error("Failed to fetch bookings")
// 	}
// }