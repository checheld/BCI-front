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
   FormHelperText,
 } from '@mui/material';
 import CloseIcon from '@mui/icons-material/Close';
 import { type Ishift } from '@/services/api/shift/shift.types';
 import { type Iemployee } from '@/services/api/employee/employee.types';
 import { LocationShift } from '@/types/location';
 import { format, parseISO } from 'date-fns';

 interface ShiftForm {
   name: string;
   employeeId: string;
   locationId: string;
   date: string;
   startTime: string;
   endTime: string;
 }

 interface ShiftModalProps {
   open: boolean;
   onClose: () => void;
   onSubmit: (shiftData: any) => Promise<void>;
   shift?: Ishift | null;
   employees: Iemployee[];
   companyId: string;
   locationId: string;
   initialDate?: string | null;
   locations: LocationShift[];
 }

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
   locationId,
   initialDate,
   locations,
 }) => {
   const [formData, setFormData] = React.useState<ShiftForm>({
     name: '',
     employeeId: '',
     locationId: '',
     date: initialDate ?? '',
     startTime: '',
     endTime: '',
   });
   const [isLoading, setIsLoading] = React.useState(false);
   const [errors, setErrors] = React.useState<Partial<ShiftForm>>({});

   React.useEffect(() => {
     if (shift) {
       setFormData({
         name: shift.name || '',
         employeeId: shift.employeeId,
         locationId: shift.locationId,
         date: shift.date ? format(new Date(shift.date), 'yyyy-MM-dd') : '',
         startTime: shift.startTime ? format(new Date(shift.startTime), 'HH:mm') : '',
         endTime: shift.endTime ? format(new Date(shift.endTime), 'HH:mm') : '',
       });
     } else {
       setFormData({
         name: '',
         employeeId: '',
         locationId: locationId,
         date: initialDate ?? '',
         startTime: '',
         endTime: '',
       });
     }
     setErrors({}); // Clear errors on open/shift change
   }, [shift, open, initialDate]);

   const handleChange = (
     event: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>,
   ) => {
     const { name, value } = event.target;
     setFormData(prev => ({ ...prev, [name!]: value }));
     setErrors(prev => ({ ...prev, [name!]: '' }));
   };

   const handleSelectChange = (event: any) => {
     const { name, value } = event.target;
     setFormData(prev => ({ ...prev, [name]: value }));
     setErrors(prev => ({ ...prev, [name!]: '' }));
   };

   const validateField = (name: keyof ShiftForm, value: string): string => {
     switch (name) {
       case 'name':
         return !value.trim() ? 'Shift name is required' : '';
       case 'employeeId':
         return !value ? 'Employee assignment is required' : '';
       case 'locationId':
         return !value ? 'Location assignment is required' : '';
       case 'date':
         return !value ? 'Date is required' : '';
       case 'startTime':
         return !value ? 'Start time is required' : '';
       case 'endTime':
         return !value ? 'End time is required' : '';
       default:
         return '';
     }
   };

   const validateTimes = (startTime: string, endTime: string): string => {
     if (startTime && endTime && startTime >= endTime) {
       return 'End time must be after start time';
     }
     return '';
   };

   const validateForm = (): boolean => {
     let isValid = true;
     const newErrors: Partial<ShiftForm> = {};

     for (const key in formData) {
       const error = validateField(key as keyof ShiftForm, formData[key as keyof ShiftForm]);
       if (error) {
         newErrors[key as keyof ShiftForm] = error;
         isValid = false;
       }
     }

     const timeError = validateTimes(formData.startTime, formData.endTime);
     if (timeError) {
       newErrors.endTime = timeError;
       isValid = false;
     }

     setErrors(newErrors);
     return isValid;
   };

   const handleSubmit = async (event: React.FormEvent) => {
     event.preventDefault();
     if (validateForm()) {
       setIsLoading(true);
       try {
        const startDateTime = formData.startTime//parseISO(`${formData.date}T${formData.startTime}:00`);
        const endDateTime = formData.endTime//parseISO(`${formData.date}T${formData.endTime}:00`);  

         const shiftPayload = {
           ...formData,
           id: shift?.id,
           date: formData.date,
           startTime: startDateTime,
           endTime: endDateTime,
           companyId,
         };
         await onSubmit(shiftPayload);
         onClose();
       } catch (error) {
         console.error('Failed to save shift:', error);
       } finally {
         setIsLoading(false);
       }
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
           sx={{ position: 'absolute', right: 8, top: 8, color: theme => theme.palette.grey[500] }}
         >
           <CloseIcon />
         </IconButton>
         <Typography id='shift-modal-title' variant='h6' component='h2'>
           {shift ? 'Edit Shift' : 'Create Shift'}
         </Typography>
         {initialDate && (
           <Typography  gutterBottom>
             {format(parseISO(initialDate), 'EEEE')}
           </Typography>
         )}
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
               <MenuItem value=''><em>Select Employee</em></MenuItem>
               {employees.map(employee => (
                 <MenuItem key={employee.id} value={employee.id}>
                   {`${employee.firstName} ${employee.lastName}`}
                 </MenuItem>
               ))}
             </Select>
             {errors.employeeId && <FormHelperText>{errors.employeeId}</FormHelperText>}
           </FormControl>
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
               <MenuItem value=''><em>Select Location</em></MenuItem>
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
             inputProps={{ step: 300 }}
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
             inputProps={{ step: 300 }}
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