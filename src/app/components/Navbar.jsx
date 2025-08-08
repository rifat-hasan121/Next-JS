import React from 'react'

export default function Navbar() {
  return (
    <div>
      <nav className='flex justify-center items-center bg-gray-800 text-white p-4'>
        <ul className='flex space-x-4'>
          <li>
            <a href="/home">Home</a>
          </li>
          <li>
            <a href="/about">About</a>
          </li>
          <li>
            <a href="/contact">Contact</a>
          </li>
        </ul>
      </nav>
    </div>
  );
}
