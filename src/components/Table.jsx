import React, {useEffect, useState} from 'react';
import { Table as MuiTable, TableBody,Box, TableCell, TableContainer, TableHead, TableRow, Button, Paper, Typography } from '@mui/material';
import './Table.css';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';

import FormPopup from './FormPopup';

const STORAGE_KEY = 'studentData';

    const getData = () => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
    };

    const saveData = (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    };

const Table = () => {
  const [data, setData] = useState([]);
  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState(null);
  const [selectedRowId, setSelectedRowId] = useState(null);


   useEffect(() => {
    setData(getData());
  }, []);

  
  const handleAdd = () => {
    setEditData(null);
    setOpen(true);
  };

  const handleEdit = (item) => {
    console.log("item",item);
    setEditData(item);
    setOpen(true);
  };

  const handleDelete = (id) => {
    console.log("id--->",id);
    console.log('data--->',data);
    const updatedData = data.filter(item => item.id !== id);
    setData(updatedData);
    saveData(updatedData);
  }


   const handleFormSubmit = (formData) => {
    console.log('formData---->',formData);
    let updatedData;
    if (editData) {
      updatedData = data.map(item => (item.id === formData.id ? formData : item));
    } else {
      updatedData = [...data, { ...formData, id: Date.now() }];
    }
    setData(updatedData);
    saveData(updatedData);
    setOpen(false);
  };

  const handleClose = () => {         
    setOpen(false);
    window.location.reload();
  }

 const handleColor = (id, color) => {
  setSelectedRowId(id);
};
  return(

      <Box className='table-container'>
        <Typography sx={{fontWeight:'bold', fontSize:'24px',mb:4}}>Student Details</Typography>
       <Box className='table-header' sx={{display:'flex', justifyContent:'flex-end', alignItems:'end', mb:2, mr:10}}>
            <Button onClick={handleAdd} variant="contained" sx={{backgroundColor:'#f7ba85ff', '&:hover':{backgroundColor:'#ef9444ff'}, color:'#fff', fontWeight:'bold', px:2, py:1, borderRadius:'8px'}}>
             <AddIcon /> Add
           </Button>
       </Box>
      
      <TableContainer className='table' sx={
        {marginLeft:'150px',maxHeight: '60vh',maxWidth:'80vw', borderRadius:'8px', boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)', backgroundColor: '#fff',border:'1px solid #ddd'}
      }>
        <MuiTable>
          <TableHead className='table-head'>
            <TableRow className='table-row' sx={{backgroundColor:'#f7ba85ff'}}>
              <TableCell className='tableCell' sx={{fontWeight:'bold', color:'#fff'}}>Name</TableCell>  
              <TableCell className='tableCell' sx={{fontWeight:'bold', color:'#fff'}}>Age</TableCell>  
              <TableCell className='tableCell' sx={{fontWeight:'bold', color:'#fff'}}>Location</TableCell>
              <TableCell className='tableCell' sx={{fontWeight:'bold', color:'#fff'}}>Gender</TableCell>
              <TableCell className='tableCell' sx={{fontWeight:'bold', color:'#fff'}}>Interested in React Course</TableCell>
              <TableCell className='tableCell' sx={{fontWeight:'bold', color:'#fff'}}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data.length === 0 ? (
    <TableRow>
      <TableCell colSpan={6} align="center">
        No data found
      </TableCell>
    </TableRow>
  ) : (
            data.map((item) => (
              // <TableRow key={item.id} 
              // //  onClick={() => handleColor(item.id, item.favColor)}
              // //   sx={{
              // //     cursor: 'pointer',
              // //     backgroundColor: selectedRowId === item.id ? item.favColor : 'transparent'
              // //   }}
              // //  sx={{
              // //   cursor: 'pointer',
              // //   "&:hover": {
              // //     backgroundColor: item.favColor,
              // //   }
              // // }}
              // >
              //   <TableCell>{item.name}</TableCell>
              //   <TableCell>{item.age}</TableCell>
              //   <TableCell>{item.location}</TableCell>
              //   <TableCell>{item.gender}</TableCell>
              //   <TableCell>{item.interestInReact ? 'Yes' : 'No'}</TableCell>
              //   <TableCell>
              //     <Button  onClick={() => handleEdit(item)} sx={{mr:1, color:'#edc95dff','&:hover':{color:'#f2e1aeff'}}}>
              //       <EditIcon />
              //     </Button>
              //     <Button onClick={() => handleDelete(item.id)} sx={{color:'red','&:hover':{color:'#f47f83ff'}}}>
              //       <DeleteIcon />
              //     </Button>
              //      <Button onClick={() => handleColor(item.id, item.favColor)} 
              //       sx={{
              //     cursor: 'pointer',
              //     backgroundColor: selectedRowId === item.id ? item.favColor : 'transparent'
              //   }}
              // >
              //       <ColorLensIcon />
              //     </Button>
              //   </TableCell>
              // </TableRow>
               <TableRow
    key={item.id}
    sx={{
      backgroundColor: selectedRowId === item.id ? item.favColor : "transparent"
    }}
  >
    <TableCell>{item.name}</TableCell>
    <TableCell>{item.age}</TableCell>
    <TableCell>{item.location}</TableCell>
    <TableCell>{item.gender}</TableCell>
    <TableCell>{item.interestInReact ? 'Yes' : 'No'}</TableCell>

    <TableCell>
      <Button 
        onClick={() => handleEdit(item)}
        sx={{ mr: 1, color: '#edc95dff','&:hover': { color: '#f2e1aeff' }}}
      >
        <EditIcon />
      </Button>

      <Button
        onClick={() => handleDelete(item.id)}
        sx={{ color: 'red','&:hover':{color:'#f47f83ff'}}}
      >
        <DeleteIcon />
      </Button>

      <Button onClick={() => handleColor(item.id)} sx={{ cursor: 'pointer', color:'yellow'}}>
        <VisibilityIcon />
      </Button>
    </TableCell>
  </TableRow>
            ))
        )}
          </TableBody>
        </MuiTable>
      </TableContainer>
      <FormPopup open={open} onClose={handleClose}  initialData={editData} handleSubmit={handleFormSubmit} />
    </Box>
  )
  
}

export default Table;