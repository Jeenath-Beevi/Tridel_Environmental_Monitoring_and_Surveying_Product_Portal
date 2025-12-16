import React from 'react'
import { Link } from 'react-router-dom'
import AdminHeader from './AdminHeader'

const Admin = () => {
  return (
    <>
    <AdminHeader title={"Welcome to Admin Panel"} />
    <section className="container mt-5">
      <div className='d-flex flex-column align-items-center gap-3'>
        <Link className='tridel-color' to={"/existing-products"}>Manage Products</Link>
        </div>
    </section>
    </>
  )
}

export default Admin