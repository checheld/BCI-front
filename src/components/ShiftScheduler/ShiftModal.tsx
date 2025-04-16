import * as React from 'react';
 import {
   Modal,
   Box,
   Typography,
   TextField,
   Button,
   Select,
   MenuItem,
   FormControl,
   InputLabel,
   IconButton,
   CircularProgress,
   FormHelperText, // Import FormHelperText
 } from '@mui/material';
 import CloseIcon from '@mui/icons-material/Close';
 import { type Ishift } from '@/services/api/shift/shift.types';
 import { type Iemployee } from '@/services/api/employee/employee.types';
 import { LocationShift } from '@/types/location';
 import { format, parseISO } from 'date-fns';


 type ShiftModalProps = {
   open: boolean;
   onClose: () => void;
   onSubmit: (shiftData: any) => Promise<void>; // eslint-disable-line @typescript-eslint/no-explicit-any
   shift?: Ishift | null; // Shift data for editing, null for creating
   employees: Iemployee[]; // List of employees to assign
   companyId: string;
   initialDate?: string | null; // For pre-filling date when creating
   locations: LocationShift[];
 };
 
 const style = {
   position: 'absolute' as const,
   top: '50%',
   left: '50%',
   transform: 'translate(-50%, -50%)',
   width: 400,
   bgcolor: 'background.paper',
   border: '2px solid #000',
   boxShadow: 24,
   p: 4,
 };
 
 const ShiftModal: React.FC<ShiftModalProps> = ({
   open,
   onClose,
   onSubmit,
   shift,
   employees,
   companyId,
   initialDate,
   locations
 }) => {
  
  console.log({ locations })
  console.log({ initialDate })

   const [formData, setFormData] = React.useState({
     name: '',
     employeeId: '',
     locationId: '',
     date: initialDate ?? '',
     startTime: '',
     endTime: '',
   });
   const [isLoading, setIsLoading] = React.useState(false);
   const [errors, setErrors] = React.useState({
     name: '',
     employeeId: '',
     locationId: '',
     date: '',
     startTime: '',
     endTime: '',
   });
 
   React.useEffect(() => {
     if (shift) {
       setFormData({
         name: shift.name || '', // Add name if available
         employeeId: shift.employeeId,
         locationId: shift.locationId, // Set locationId from shift data
         date: shift.date ? format(new Date(shift.date), 'yyyy-MM-dd') : '',
         startTime: shift.startTime ? format(new Date(shift.startTime), 'HH:mm') : '',
         endTime: shift.endTime ? format(new Date(shift.endTime), 'HH:mm') : '',
       });
     } else {
       // Reset for creation, potentially prefill date
       setFormData({
         name: '',
         employeeId: '',
         locationId: '', // Reset location
         date: initialDate ??  '',
         startTime: '',
         endTime: '',
       });
     }
 
     // Clear errors when modal opens or shift changes
     setErrors({
       name: '',
       employeeId: '',
       locationId: '', // Clear location error
       date: '',
       startTime: '',
       endTime: '',
     });
   }, [shift, open, initialDate]);
 
   const handleChange = (
     event: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>,
   ) => {
     const { name, value } = event.target;
     setFormData(prev => ({ ...prev, [name!]: value }));
     // Clear specific error on change
     if (errors[name as keyof typeof errors]) {
       setErrors(prev => ({ ...prev, [name!]: '' }));
     }
   };
 
   const handleSelectChange = (event: any) => {
     const { name, value } = event.target;
     setFormData(prev => ({ ...prev, [name]: value }));
     if (errors[name as keyof typeof errors]) {
       setErrors(prev => ({ ...prev, [name!]: '' }));
     }
   };
 
   const validateForm = () => {
     const newErrors = {
       name: '',
       employeeId: '',
       locationId: '',
       date: '',
       startTime: '',
       endTime: '',
     };
     let isValid = true;
 
     if (!formData.name.trim()) {
       newErrors.name = 'Shift name is required';
       isValid = false;
     }
 
     if (!formData.employeeId) {
       newErrors.employeeId = 'Employee assignment is required';
       isValid = false;
     }
 
     if (!formData.locationId) {
       newErrors.locationId = 'Location assignment is required';
       isValid = false;
     }
 
     if (!formData.date) {
       newErrors.date = 'Date is required';
       isValid = false;
     }
 
     if (!formData.startTime) {
       newErrors.startTime = 'Start time is required';
       isValid = false;
     }
 
     if (!formData.endTime) {
       newErrors.endTime = 'End time is required';
       isValid = false;
     }
 
     if (formData.startTime && formData.endTime && formData.startTime >= formData.endTime) {
       newErrors.endTime = 'End time must be after start time';
       isValid = false;
     }
 
     setErrors(newErrors);
     return isValid;
   };
 
   const handleSubmit = async (event: React.FormEvent) => {
     event.preventDefault();
     if (!validateForm()) {
       return;
     }
 
     setIsLoading(true);
     try {
       // Combine date and time strings into Date objects
       const startDateTime = parseISO(`${formData.date}T${formData.startTime}:00`); // Add seconds for ISO parsing
       const endDateTime = parseISO(`${formData.date}T${formData.endTime}:00`);   // Add seconds for ISO parsing
 
       const shiftPayload = {
         ...formData,
         id: shift?.id, // Include ID if editing
         date: parseISO(formData.date), // Ensure date is a Date object if required by API
         startTime: startDateTime,
         endTime: endDateTime,
         companyId,
         // locationId is now directly from formData, ensure it's set
         // Remove the default fallback: || 'default-location-id'
       };
       await onSubmit(shiftPayload);
       onClose(); // Close modal on success
     } catch (error) {
       console.error('Failed to save shift:', error);
       // Error display is handled in the parent component (Shifts.tsx) toast
     } finally {
       setIsLoading(false);
     }
   };
 
   return (
     <Modal
       open={open}
       onClose={onClose}
       aria-labelledby='shift-modal-title'
       aria-describedby='shift-modal-description'
     >
       <Box sx={style}>
         <IconButton
           aria-label='close'
           onClick={onClose}
           sx={{
             position: 'absolute',
             right: 8,
             top: 8,
             color: theme => theme.palette.grey[500],
           }}
         >
           <CloseIcon />
         </IconButton>
         <Typography id='shift-modal-title' variant='h6' component='h2'>
           {shift ? 'Edit Shift' : 'Create Shift'}
         </Typography>
         <Box component='form' onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
           <TextField
             margin='normal'
             required
             fullWidth
             id='name'
             label='Shift Name'
             name='name'
             value={formData.name}
             onChange={handleChange}
             error={Boolean(errors.name)}
             helperText={errors.name}
             disabled={isLoading}
           />
           <FormControl fullWidth margin='normal' required error={Boolean(errors.employeeId)} disabled={isLoading}>
             <InputLabel id='employee-select-label'>Employee</InputLabel>
             <Select
               labelId='employee-select-label'
               id='employeeId'
               name='employeeId'
               value={formData.employeeId}
               label='Employee'
               onChange={handleSelectChange}
             >
               <MenuItem value=''>
                 <em>Select Employee</em>
               </MenuItem>
               {employees.map(employee => (
                 <MenuItem key={employee.id} value={employee.id}>
                   {`${employee.firstName} ${employee.lastName}`}
                 </MenuItem>
               ))}
             </Select>
             {/* Use FormHelperText for errors */}
             {errors.employeeId && <FormHelperText>{errors.employeeId}</FormHelperText>}
           </FormControl>
           {/* Location Select */}
           <FormControl fullWidth margin='normal' required error={Boolean(errors.locationId)} disabled={isLoading}>
               <InputLabel id='location-select-label'>Location</InputLabel>
               <Select
                   labelId='location-select-label'
                   id='locationId'
                   name='locationId'
                   value={formData.locationId}
                   label='Location'
                   onChange={handleSelectChange}
               >
                   <MenuItem value=''>
                       <em>Select Location</em>
                   </MenuItem>
                   {locations.map(location => (
                       <MenuItem key={location._id} value={location._id}>
                           {location.name}
                       </MenuItem>
                   ))}
               </Select>
               {errors.locationId && <FormHelperText>{errors.locationId}</FormHelperText>}
           </FormControl>
           <TextField
             margin='normal'
             required
             fullWidth
             id='startTime'
             label='Start Time'
             name='startTime'
             type='time'
             value={formData.startTime}
             onChange={handleChange}
             InputLabelProps={{ shrink: true }}
             inputProps={{ step: 300 }} // 5 min
             error={Boolean(errors.startTime)}
             helperText={errors.startTime}
             disabled={isLoading}
           />
           <TextField
             margin='normal'
             required
             fullWidth
             id='endTime'
             label='End Time'
             name='endTime'
             type='time'
             value={formData.endTime}
             onChange={handleChange}
             InputLabelProps={{ shrink: true }}
             inputProps={{ step: 300 }} // 5 min
             error={Boolean(errors.endTime)}
             helperText={errors.endTime}
             disabled={isLoading}
           />
           <Button
             type='submit'
             fullWidth
             variant='contained'
             sx={{ mt: 3, mb: 2 }}
             disabled={isLoading}
           >
             {isLoading ? <CircularProgress size={24} /> : (shift ? 'Save Changes' : 'Create Shift')}
           </Button>
         </Box>
       </Box>
     </Modal>
   );
 };
 
 export default ShiftModal;