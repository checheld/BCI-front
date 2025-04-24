import * as React from 'react';
import {
  Box,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  IconButton,
  Container,
  Card,
} from '@mui/material';
import AddIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/DeleteOutlineOutlined';
import PageContainer from '@/components/PageContainer';
import { PlaceModal } from '@/components/PlaceModal';
import api from '@/services/api/admin';
import { useAdminStore } from '@/services/store/adminStore/AdminStoreContext';
import {
  type PlaceFormData,
  type Place,
} from '@/types/location';

const PlacesPage = () => {
  const { company } = useAdminStore();
  const [isLoading, setIsLoading] = React.useState(true);
  const [places, setPlaces] = React.useState<Place[]>([]);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [selectedList, setSelectedPlace] = React.useState<PlaceFormData | undefined>(undefined);
  const companyId = company?.id ?? '';

  const getPlaces = async () => {
    try {
      setIsLoading(true);
      const lists: Place[] = await api.place.get.byCompany(companyId);
      setPlaces(lists);
    } catch (error) {
      if (error instanceof Error) {
        console.error('Failed to fetch places:', error.message);
      } else {
        console.error('Failed to fetch places:', 'An unknown error occurred');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (formData: PlaceFormData) => {
    try {
      if (formData.id) {
        // Update existing place
        await api.place.put.update(formData);
      } else {
        // Create new place
        const payload = {
          ...formData,
          companyId,
        };
        await api.place.post.create(payload);
      }

      getPlaces();
    } catch (error) {
      console.error('Failed to save place:', error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.place.delete(id);
      getPlaces();
    } catch (error) {
      console.error('Failed to delete place:', error);
    }
  };

  const handleEdit = (list: Place) => {
    console.log({ list });
    setSelectedPlace({
      id: list.id,
      address: list.address,
      city: list.city,
      companyId: list.companyId,
      country: list.country,
      lat: list.lat,
      lng: list.lng,
      name: list.name,
    });
    setIsModalOpen(true);
  };

  React.useEffect(() => {
    if (companyId) {
      getPlaces();
    }
  }, [companyId]);

  return (
    <PageContainer margin='10rem'>
      <Typography variant='h4' textAlign='center' sx={{ mb: '0.8rem' }}>
        Places
      </Typography>
      <Container maxWidth='sm' sx={{ minWidth: '80rem' }}>
        <Card
          sx={{
            borderRadius: '0.8rem',
            boxShadow: '0 .4rem 0.8rem rgba(0,0,0,0.1)',
            p: '0.8rem',
          }}
        >
          <Box sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
            <Typography variant='h6' sx={{ mb: '0.8rem' }}>
              Places
            </Typography>
            <IconButton
              onClick={() => {
                setSelectedPlace(undefined);
                setIsModalOpen(true);
              }}
              sx={{ ml: 'auto' }}
              aria-label='add new place'
            >
              <AddIcon fontSize='large' />
            </IconButton>
          </Box>

          {isLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: '2rem' }}>
              <CircularProgress />
            </Box>
          ) : (
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Place</TableCell>
                  <TableCell>Lat</TableCell>
                  <TableCell>Lng</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {places.length > 0 ? (
                  places.map(list => (
                    <TableRow key={list.id}>
                      <TableCell>{list.id}</TableCell>
                      <TableCell>
                        {list.name}
                      </TableCell>
                      <TableCell>{list.lat}</TableCell>
                      <TableCell>{list.lng}</TableCell>
                      <TableCell>
                        <IconButton
                          onClick={async () => handleDelete(list.id)}
                          aria-label='delete'
                        >
                          <DeleteIcon />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} align='center'>
                      No places found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </Card>
      </Container>

      <PlaceModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedPlace(undefined);
        }}
        onSubmit={handleSubmit}
        initialData={selectedList ?? undefined}
      />
    </PageContainer>
  );
};

export default PlacesPage;
