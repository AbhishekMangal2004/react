import { Link } from 'react-router-dom'
import React from 'react'

const Home = () => {
    return (
        <>
            <h1>help</h1>
            <Link to="/about" style={{ padding: "12px 24px", backgroundColor: "#2196F3", color: "white", }}>About</Link>
        </>

    )
}

export default Home