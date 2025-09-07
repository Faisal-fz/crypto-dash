import React from 'react'

function FilterInput({filter,setFilter}) {
  return (
    <div className='filter'>
        <input
        type='text'
        placeholder='Filter coins...'
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        >
        </input>
    </div>
  )
}

export default FilterInput