import React, { useState } from 'react'

const QRCode = () => {
    const [text, setText] = useState('')
    const [src, setSrc] = useState()
    const [showQr, setShowQr] = useState(false)

    const generate = () => {
        if (text != '') {
            setSrc(`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${text}`)
            setShowQr(true)
            setText('')
        }
    }
    return (
        <div className='bg-white flex flex-col p-6 rounded-xl'>
            <input className='p-2 outline-none bg-gray-300 rounded mb-2' value={text} onChange={(e) => { setText(e.target.value) }} type="text" placeholder='Write here...' />
            <div className={`mx-auto transition-all duration-2000 ease-in-out overflow-hidden
            ${showQr ? "opacity-100 scale-100 max-h-96" : "opacity-0 scale-0 max-h-0"}
        `} >
                <img src={src} alt="" className='' />
            </div>
            <button onClick={generate} className='bg-violet-800 text-white rounded py-2 mt-2'>Generate</button>
        </div>
    )
}

export default QRCode