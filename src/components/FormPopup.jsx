import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogActions, DialogContent, DialogTitle,
  TextField, Button, FormControl, InputLabel, Select, MenuItem
} from '@mui/material';

const FormPopup = ({ open, onClose, handleSubmit, initialData }) => {
  const [formData, setFormData] = useState(
    initialData || { name: '', age: '', location: '', gender: '', interestedInReact: '', favColor: '' }
  );
  const [errors, setErrors] = useState({});

   useEffect(() => {
    setFormData(initialData || { name: '', age: '', location: '', gender: '', interestedInReact: '', favColor: '' });
  }, [initialData, open]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };


  const validate = (data) => {
    const err = {};
    if (!data.name) err.name = 'Name is required';
    if (!data.age) err.age = 'Age is required';
    else if (isNaN(data.age) || Number(data.age) <= 0) err.age = 'Enter a valid age';
    if (!data.location) err.location = 'Location is required';
    if (!data.gender) err.gender = 'Gender is required';
    if (!data.interestedInReact) err.interestedInReact = 'Please select Yes or No';
    if (!data.favColor) err.favColor = 'Please select your favorite color';
    console.log("error---->",err);
    return err;
  };


  const onSubmit = (e) => {
    console.log("FFormrata---->",formData);
    e.preventDefault();
   const validationErrors = validate(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      handleSubmit(formData);
      console.log("FFormrata---->",formData);
      // setFormData({ name: '', age: '', location: '', gender: '', interestedInReact: '', favColor: '' });
      onClose();

    }
  };

  return (
    <Dialog open={open} onClose={onClose} sx={{ '& .MuiDialog-paper': { borderRadius: '8px',width:'30vw' } }}>
      <DialogTitle>{initialData ? 'Edit student interest' : 'Add student interest'}</DialogTitle>
      <DialogContent 
      component="form"
      noValidate
      autoComplete="off">
        <TextField
          autoFocus
          margin="dense"
          name="name"
          label="Name"
          type="text"
          fullWidth
          variant="outlined"
          value={formData.name}
          onChange={handleChange}
          error={!!errors.name}
          helperText={errors.name}

        />
        <TextField
          margin="dense"
          required
          name="age"
          label="Age"
          type="number"
          fullWidth
          variant="outlined"
          value={formData.age}
          onChange={handleChange}
          error={!!errors.age}
          helperText={errors.age}
        />
        <TextField
          margin="dense"
          required
          name="location"
          label="Location"
          type="text"
          fullWidth
          variant="outlined"
          value={formData.location}
          onChange={handleChange}
          error={!!errors.location}
          helperText={errors.location}
        />
        <FormControl fullWidth margin="dense">
          <InputLabel id="gender-label">Gender</InputLabel>
          <Select
            labelId="gender-label"
            required
            name="gender"
            value={formData.gender}
            label="Gender"
            onChange={handleChange}
            error={!!errors.gender}
          helperText={errors.gender}
          >
            <MenuItem value=""><em>None</em></MenuItem>
            <MenuItem value="Male">Male</MenuItem>
            <MenuItem value="Female">Female</MenuItem>
            <MenuItem value="Other">Other</MenuItem>
          </Select>
        </FormControl>
        <FormControl fullWidth margin="dense">
          <InputLabel id="interested-label">Interested in React Course</InputLabel>
          <Select
            labelId="interested-label"
            name="interestedInReact"
            value={formData.interestedInReact}
            label="Interested in React Course"
            onChange={handleChange}
            error={!!errors.interestedInReact}
            helperText={errors.interestedInReact}
          >
            <MenuItem value=""><em>None</em></MenuItem>
            <MenuItem value="Yes">Yes</MenuItem>
            <MenuItem value="No">No</MenuItem>
          </Select>
        </FormControl>
        <FormControl fullWidth margin="dense"> 
        {/* <InputLabel id="favcolor">Select your favorite color</InputLabel> */}
        <TextField
          autoFocus
          margin="dense"
          name="favColor"
          label="favColor"
          type="color"
          fullWidth
          variant="outlined"
          value={formData.favColor||"#d3d3d3"}
          onChange={handleChange}
          error={!!errors.favColor}
          helperText={errors.favColor}

        />
        </FormControl>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} sx={{ color: 'red',fontWeight: 'bold','&:hover':{color:'#f47f83ff'} }}>
          Cancel
        </Button>
        <Button onClick={onSubmit} sx={{ color: 'green', fontWeight: 'bold','&:hover':{color:'#4ed841ff'} }}>
          {initialData ? 'Update' : 'Add'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default FormPopup;

// complted