'use client'

import { Upload } from 'lucide-react'

const FileUploadComponent = () => {
    const handleFileUploadButtonClick = async () => {

        const el = document.createElement('input')
        el.setAttribute('type', 'file')
        el.setAttribute('accept', 'application/pdf')
        el.addEventListener('change', async (ev) => {
            if (el.files && el.files.length > 0) {
                const file = el.files[0]
                if (file) {
                    const formData = new FormData()
                    formData.append('pdf', file)
                    try {
                        const res = await fetch('http://localhost:8000/upload/pdf', {
                            method: 'POST',
                            body: formData
                        })
                        console.log(res)
                    } catch (error) {
                        console.error(error)
                    }
                }
            }
        })
        el.click();
    }

    return (
        <div className='cursor-pointer bg-slate-900 text-white shadow-2xl flex justify-center items-center p-4 rounded-lg border-white border'>
            <div onClick={handleFileUploadButtonClick} className='flex justify-center items-center gap-4'>
                <h3>Upload PDF file</h3>
                <Upload />
            </div>
        </div>
    );
};

export default FileUploadComponent
