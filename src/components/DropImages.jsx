import React, {useEffect, useState} from 'react';
import {useDropzone} from 'react-dropzone';
import {Typography} from '@material-tailwind/react'

const thumbsContainer = {
  display: 'flex',
  flexDirection: 'row',
  flexWrap: 'wrap',
  marginTop: 16
};

const thumb = {
  display: 'inline-flex',
  borderRadius: 2,
  border: '1px solid #eaeaea',
  marginBottom: 8,
  marginRight: 8,
  width: 100,
  height: 100,
  padding: 4,
  boxSizing: 'border-box'
};

const thumbInner = {
  display: 'flex',
  minWidth: 0,
  overflow: 'hidden'
};

const img = {
  display: 'block',
  width: 'auto',
  height: '100%'
};


export default function Previews(props) {
  const [files, setFiles] = useState([]);
  const {getRootProps, getInputProps} = useDropzone({
    accept: {
      'image/*': []
    },
    onDrop: acceptedFiles => {
      setFiles(acceptedFiles.map(file => Object.assign(file, {
        preview: URL.createObjectURL(file)
      })));
    },
    maxFiles:1
  });
  
  const thumbs = files.map(file => (
    <div style={thumb} key={file.name}>
      <div style={thumbInner}>
        <img
          src={file.preview}
          style={img}
          // Revoke data uri after image is loaded
          onLoad={() => { URL.revokeObjectURL(file.preview) }}
        />
      </div>
    </div>
  ));

  useEffect(() => {
    // Make sure to revoke the data uris to avoid memory leaks, will run on unmount
    return () => files.forEach(file => URL.revokeObjectURL(file.preview));
  }, []);

  const [isDragging, setIsDragging] = React.useState(false);

  const handleDragEnter = () => setIsDragging(true);
  const handleDragLeave = () => setIsDragging(false);
  const grabbingClass = "cursor-grabbing";
  const grabClass = "cursor-grab";
  const dropzoneClasses = `border border-gray-blue-300 p-3 hover:cursor  rounded-2xl
                         ${ isDragging ? grabbingClass : grabClass }`;

  return (
    <section  className={dropzoneClasses}
    onDragStart={handleDragEnter}
    onDragEnd={handleDragLeave}
    draggable 
    >
      <div {...getRootProps({className: 'border-3 py-5  px-10 border-dashed bg-indigo-700/10 rounded-xl border border-pink-700 '})}>
        <input {...getInputProps()} 
        onChange={e=>console.log(e.target.files)}/>
        <Typography variant="small" className="text-indigo-800 ">
            Arrastra y suelta una imagen para este producto
        </Typography>
      </div>
      <aside className="flex justify-center items-center">
        {thumbs}
      </aside>
    </section>
  );
}

<Previews />