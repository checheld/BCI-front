import * as React from "react";
import { toast } from "react-toastify";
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
  useMediaQuery,
  useTheme,
  Tooltip,
} from "@mui/material";
import AddIcon from "@mui/icons-material/AddCircleOutlineOutlined";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/DeleteOutlineOutlined";
import * as styled from "./PlacesStyles";
import PageContainer from "@/components/PageContainer";
import { PlaceModal } from "@/components/PlaceModal";
import api from "@/services/api/admin";
import { useAdminStore } from "@/services/store/adminStore/AdminStoreContext";
import { type PlaceFormData, type Place } from "@/types/location";
import SubmitModal from "@/components/SubmitModal/SubmitModal";
import LocationOn from "@mui/icons-material/LocationOn";

const GOOGLE_MAP_URL = "https://www.google.com/maps";

const PlacesPage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));
  const { company } = useAdminStore();
  const [isLoading, setIsLoading] = React.useState(true);
  const [places, setPlaces] = React.useState<Place[]>([]);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState(false);
  const [deletePlaceId, setDeletePlaceId] = React.useState("");
  const [selectedList, setSelectedPlace] = React.useState<
    PlaceFormData | undefined
  >(undefined);
  const companyId = company?.id ?? "";

  const getPlaces = async () => {
    try {
      setIsLoading(true);
      const lists: Place[] = await api.place.get.byCompany(companyId);
      setPlaces(lists);
      toast.success("Places loaded successfully");
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      toast.error(`Failed to fetch places: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (formData: PlaceFormData) => {
    try {
      if (formData.id) {
        await api.place.put.update(formData);
        toast.success("Place updated successfully");
      } else {
        const payload = {
          ...formData,
          companyId,
        };
        await api.place.post.create(payload);
        toast.success("Place created successfully");
      }

      getPlaces();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to save place";
      toast.error(errorMessage);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.place.delete(id);
      toast.success("Place deleted successfully");
      getPlaces();
      handleCloseDeleteModal();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to delete place";
      toast.error(errorMessage);
    }
  };

  const handleEdit = (list: Place) => {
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
    toast.info("Editing place");
  };

  const openGoogleMapsWithCoordinates = (lat: string, lng: string) => {
    window.open(`${GOOGLE_MAP_URL}/place/${lat},${lng}`, "_blank");
  };

  const handleOpenDeleteModal = () => {
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
  };

  React.useEffect(() => {
    if (companyId) {
      getPlaces();
    }
  }, [companyId]);

  const placesList = React.useMemo(() => {
    if (places.length === 0) {
      return (
        <TableRow>
          <TableCell colSpan={isMobile ? 2 : 4} align='center'>
            No places found.
          </TableCell>
        </TableRow>
      );
    }

    return places.map((list) => (
      <TableRow key={list.id}>
        <TableCell sx={{ maxWidth: "160px", overflow: "hidden" }}>
          {list.name}
          {isMobile && (
            <Typography
              variant='caption'
              display='block'
              color='text.secondary'
            >
              {list.lat}, {list.lng}
            </Typography>
          )}
        </TableCell>
        {!isMobile && (
          <>
            <TableCell>{list.lat}</TableCell>
            <TableCell>{list.lng}</TableCell>
          </>
        )}
        <TableCell>
          <Tooltip title='Edit place'>
            <IconButton
              onClick={() => {
                handleEdit(list);
              }}
              aria-label='edit'
              size={isMobile ? "small" : "medium"}
            >
              <EditIcon fontSize={isMobile ? "small" : "medium"} />
            </IconButton>
          </Tooltip>
          <Tooltip title='Open map'>
            <IconButton
              onClick={() => openGoogleMapsWithCoordinates(list.lat, list.lng)}
            >
              <LocationOn color='success' />
            </IconButton>
          </Tooltip>
          <Tooltip title='Delete place'>
            <IconButton
              onClick={async () => {
                handleOpenDeleteModal();
                setDeletePlaceId(list.id);
              }}
              aria-label='delete'
              size={isMobile ? "small" : "medium"}
            >
              <DeleteIcon
                color='error'
                fontSize={isMobile ? "small" : "medium"}
              />
            </IconButton>
          </Tooltip>
        </TableCell>
      </TableRow>
    ));
  }, [places, isMobile, handleEdit, handleOpenDeleteModal, setDeletePlaceId]);

  return (
    <PageContainer margin={isMobile ? "5rem 0 0 8rem" : "10rem"}>
      <Typography
        variant={isMobile ? "h5" : "h4"}
        textAlign='center'
        sx={{ mb: "0.8rem" }}
      >
        Places
      </Typography>

      <Container
        maxWidth={isMobile ? false : "lg"}
        sx={{
          width: "100%",
          px: isMobile ? 0 : undefined,
          minWidth: isMobile ? undefined : "80rem",
        }}
      >
        <Card
          sx={{
            borderRadius: 2,
            boxShadow: "0 .2rem 1rem rgba(0,0,0,0.1)",
            p: isMobile ? 1 : 2,
            overflowX: "auto",
          }}
        >
          <Box
            sx={{
              mb: 3,
              display: "flex",
              alignItems: "center",
              flexDirection: isMobile ? "column" : "row",
              gap: isMobile ? 1 : 0,
            }}
          >
            <Typography
              variant={isMobile ? "subtitle1" : "h6"}
              sx={{ mb: isMobile ? 0 : "0.8rem" }}
            >
              Places
            </Typography>
            <IconButton
              onClick={() => {
                setSelectedPlace(undefined);
                setIsModalOpen(true);
                toast.info("Creating new place");
              }}
              sx={{ ml: isMobile ? 0 : "auto" }}
              aria-label='add new place'
            >
              <AddIcon
                color='success'
                fontSize={isMobile ? "medium" : "large"}
              />
            </IconButton>
          </Box>

          {isLoading ? (
            <Box sx={{ display: "flex", justifyContent: "center", p: "2rem" }}>
              <CircularProgress />
            </Box>
          ) : (
            <Table size={isMobile ? "small" : "medium"}>
              <TableHead>
                <TableRow>
                  <TableCell>Place</TableCell>
                  {!isMobile && (
                    <>
                      <TableCell>Lat</TableCell>
                      <TableCell>Lng</TableCell>
                    </>
                  )}
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>{placesList}</TableBody>
            </Table>
          )}
        </Card>
      </Container>

      <PlaceModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedPlace(undefined);
          toast.info("Place editing cancelled");
        }}
        onSubmit={handleSubmit}
        initialData={selectedList ?? undefined}
      />

      <SubmitModal
        isOpen={isDeleteModalOpen}
        onClose={handleCloseDeleteModal}
        onSubmit={() => handleDelete(deletePlaceId)}
        title='Are you sure you want to delete this place?'
        text='Deleting this place will also remove all your shifts associated with it.
        This action cannot be undone.'
      />
    </PageContainer>
  );
};

export default PlacesPage;
