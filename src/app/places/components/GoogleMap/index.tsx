import React, { useState, useRef, FC, useEffect } from 'react'
import { AdvancedMarker, Map, Pin, APIProvider } from '@vis.gl/react-google-maps'
import { OverlayLayout, PlacePicker } from '@googlemaps/extended-component-library/react'
import { OverlayLayout as TOverlayLayout } from '@googlemaps/extended-component-library/overlay_layout.js'
import { PlacePicker as TPlacePicker } from '@googlemaps/extended-component-library/place_picker.js'
import './styles.sass'

const API_KEY = 'AIzaSyD16Bncpldl_98xBpdJFpaqjVfsCgetoXM'
const DEFAULT_ZOOM = 4
const DEFAULT_ZOOM_WITH_LOCATION = 16

interface IProps {
  lat: number
  lng: number
  setCenter: (center: { lat: number; lng: number }) => void
  isEdit: boolean
}

const GoogleMap: FC<IProps> = ({ lat, lng, setCenter, isEdit }) => {
  const overlayLayoutRef = useRef<TOverlayLayout>(null)
  const pickerRef = useRef<TPlacePicker>(null)
  const [location, setLocation] = useState<google.maps.places.Place | null>(null)

  useEffect(() => {
    if (location) {
      setCenter({ lat: location.location!.lat(), lng: location.location!.lng() })
    }
  }, [location])

  return (
    <div className='map'>
      <APIProvider apiKey={API_KEY}>
        <div className='map__container'>
          <div className='map__search'>
            <OverlayLayout ref={overlayLayoutRef}>
              <div slot='main'>
                <PlacePicker
                  ref={pickerRef}
                  forMap='gmap'
                  placeholder='Select location'
                  onPlaceChange={() => {
                    if (!pickerRef.current?.value) {
                      setLocation(null)
                    } else setLocation(pickerRef.current?.value)
                  }}
                />
              </div>
            </OverlayLayout>
          </div>
          <Map
            id='gmap'
            mapId='8c732c82e4ec29d9'
            center={location?.location ?? { lat, lng }}
            zoom={location?.location || isEdit ? DEFAULT_ZOOM_WITH_LOCATION : DEFAULT_ZOOM}
            gestureHandling='none'
            disableDefaultUI
            fullscreenControl={false}
            zoomControl={false}
          >
            {(location?.location || isEdit) && (
              <AdvancedMarker position={location?.location ?? { lat, lng }}>
                <Pin background={'#EF913A'} glyphColor={'#4b566b'} borderColor={'#4b566b'} />
              </AdvancedMarker>
            )}
          </Map>
        </div>
      </APIProvider>
    </div>
  )
}

export default GoogleMap
