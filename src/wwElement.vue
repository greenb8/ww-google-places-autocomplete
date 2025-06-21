<template>
  <div class="google-maps-autocomplete">
    <input
      ref="autocompleteInput"
      type="text"
      :placeholder="placeholder"
      class="google-maps-autocomplete-input"
      :class="{ 'google-maps-autocomplete-error': hasError }"
    />
    <div v-if="hasError" class="google-maps-autocomplete-error-message">
      {{ errorMessage }}
    </div>
  </div>
</template>

<script>
export default {
  props: {
    content: { type: Object, required: true },
  },
  data() {
    return {
      autocomplete: null,
      placesService: null,
      isGoogleMapsLoaded: false,
      isScriptLoading: false,
      hasError: false,
      errorMessage: '',
      // Dallas, TX coordinates for location bias
      dallasBounds: {
        north: 33.0369, // Dallas northern latitude
        south: 32.5965, // Dallas southern latitude
        east: -96.5556, // Dallas eastern longitude
        west: -97.0349, // Dallas western longitude
      },
    };
  },
  computed: {
    apiKey() {
      return this.content.apiKey || '';
    },
    placeholder() {
      return this.wwLib.wwLang.getText(this.content.placeholder || 'Enter an address');
    },
    // Computed properties for variables to update
    selectedAddressFull: {
      get() {
        return this.content.selectedAddressFull;
      },
      set(value) {
        this.wwLib?.wwVariable?.updateValue({
          value,
          variableId: this.content.selectedAddressFull,
        });
      },
    },
    selectedAddressStreet1: {
      get() {
        return this.content.selectedAddressStreet1;
      },
      set(value) {
        this.wwLib?.wwVariable?.updateValue({
          value,
          variableId: this.content.selectedAddressStreet1,
        });
      },
    },
    selectedAddressCity: {
      get() {
        return this.content.selectedAddressCity;
      },
      set(value) {
        this.wwLib?.wwVariable?.updateValue({
          value,
          variableId: this.content.selectedAddressCity,
        });
      },
    },
    selectedAddressState: {
      get() {
        return this.content.selectedAddressState;
      },
      set(value) {
        this.wwLib?.wwVariable?.updateValue({
          value,
          variableId: this.content.selectedAddressState,
        });
      },
    },
    selectedAddressZipCode: {
      get() {
        return this.content.selectedAddressZipCode;
      },
      set(value) {
        this.wwLib?.wwVariable?.updateValue({
          value,
          variableId: this.content.selectedAddressZipCode,
        });
      },
    },
    selectedAddressCountry: {
      get() {
        return this.content.selectedAddressCountry;
      },
      set(value) {
        this.wwLib?.wwVariable?.updateValue({
          value,
          variableId: this.content.selectedAddressCountry,
        });
      },
    },
    selectedAddressLat: {
      get() {
        return this.content.selectedAddressLat;
      },
      set(value) {
        this.wwLib?.wwVariable?.updateValue({
          value,
          variableId: this.content.selectedAddressLat,
        });
      },
    },
    selectedAddressLng: {
      get() {
        return this.content.selectedAddressLng;
      },
      set(value) {
        this.wwLib?.wwVariable?.updateValue({
          value,
          variableId: this.content.selectedAddressLng,
        });
      },
    },
  },
  watch: {
    apiKey: {
      immediate: true,
      handler(newVal) {
        if (newVal && !this.isGoogleMapsLoaded && !this.isScriptLoading) {
          this.loadGoogleMapsApi();
        } else if (!newVal && this.hasError) {
          this.hasError = false;
          this.errorMessage = '';
        } else if (!newVal) {
          this.showError('Please enter a Google Maps API key');
        }
      },
    },
  },
  mounted() {
    // If API key is provided on mount, load the script
    if (this.apiKey && !this.isGoogleMapsLoaded && !this.isScriptLoading) {
      this.loadGoogleMapsApi();
    } else if (!this.apiKey) {
      this.showError('Please enter a Google Maps API key');
    }
  },
  methods: {
    // Load Google Maps API script
    loadGoogleMapsApi() {
      if (window.google && window.google.maps && window.google.maps.places) {
        // Script already loaded
        this.isGoogleMapsLoaded = true;
        this.initAutocomplete();
        return;
      }

      this.isScriptLoading = true;
      this.hasError = false;

      // Generate a unique callback name to prevent conflicts
      const callbackName = `googleMapsInitCallback_${Date.now()}`;
      window[callbackName] = () => {
        this.isGoogleMapsLoaded = true;
        this.isScriptLoading = false;
        this.initAutocomplete();
        delete window[callbackName]; // Clean up
      };

      // Create script element
      const script = document.createElement('script');
      script.async = true;
      script.defer = true;
      script.src = `https://maps.googleapis.com/maps/api/js?key=${this.apiKey}&libraries=places&callback=${callbackName}`;

      // Handle script load error
      script.onerror = () => {
        this.isScriptLoading = false;
        this.showError('Failed to load Google Maps API. Check your API key.');
      };

      document.head.appendChild(script);
    },

    // Initialize Google Places Autocomplete
    initAutocomplete() {
      if (
        !this.$refs.autocompleteInput ||
        !window.google ||
        !window.google.maps ||
        !window.google.maps.places
      ) {
        return;
      }

      try {
        // Create a bounds object for Dallas, TX area
        const dallasBounds = new google.maps.LatLngBounds(
          new google.maps.LatLng(this.dallasBounds.south, this.dallasBounds.west),
          new google.maps.LatLng(this.dallasBounds.north, this.dallasBounds.east)
        );

        // Initialize the autocomplete object
        this.autocomplete = new google.maps.places.Autocomplete(this.$refs.autocompleteInput, {
          bounds: dallasBounds,
          strictBounds: false, // Set to true if you want to strictly enforce the bounds
          types: ['address'], // Restrict to addresses only
          componentRestrictions: { country: 'us' }, // Restrict to US addresses
          fields: ['address_components', 'formatted_address', 'geometry'], // Only request these fields to optimize API usage
        });

        // Add listener for place selection
        this.autocomplete.addListener('place_changed', this.handlePlaceSelect);

        this.hasError = false;
        this.errorMessage = '';
      } catch (error) {
        console.error('Error initializing Google Maps Autocomplete:', error);
        this.showError(
          'Error initializing Google Maps Autocomplete. Please refresh and try again.'
        );
      }
    },

    // Handle place selection
    handlePlaceSelect() {
      const place = this.autocomplete.getPlace();

      if (!place || !place.address_components) {
        console.warn('No details available for this place');
        return;
      }

      try {
        // Parse address components
        this.parseAndUpdateAddressData(place);
      } catch (error) {
        console.error('Error parsing address data:', error);
      }
    },

    // Parse address components and update variables
    parseAndUpdateAddressData(place) {
      // Initialize variables to store address components
      let street_number = '';
      let route = '';
      let city = '';
      let state = '';
      let zipCode = '';
      let country = '';

      // Extract address components
      for (const component of place.address_components) {
        const types = component.types;

        if (types.includes('street_number')) {
          street_number = component.long_name;
        } else if (types.includes('route')) {
          route = component.long_name;
        } else if (types.includes('locality') || types.includes('sublocality')) {
          city = component.long_name;
        } else if (types.includes('administrative_area_level_1')) {
          state = component.short_name; // Use short_name for state abbreviation (e.g., TX)
        } else if (types.includes('postal_code')) {
          zipCode = component.long_name;
        } else if (types.includes('country')) {
          country = component.long_name;
        }
      }

      // Combine street number and route for street address
      const street = street_number && route ? `${street_number} ${route}` : route || street_number;

      // Update variables if they're bound
      if (this.content.selectedAddressFull) {
        this.selectedAddressFull = place.formatted_address || '';
      }

      if (this.content.selectedAddressStreet1) {
        this.selectedAddressStreet1 = street || '';
      }

      if (this.content.selectedAddressCity) {
        this.selectedAddressCity = city || '';
      }

      if (this.content.selectedAddressState) {
        this.selectedAddressState = state || '';
      }

      if (this.content.selectedAddressZipCode) {
        this.selectedAddressZipCode = zipCode || '';
      }

      if (this.content.selectedAddressCountry) {
        this.selectedAddressCountry = country || '';
      }

      // Update latitude and longitude if available and variables are bound
      if (place.geometry && place.geometry.location) {
        if (this.content.selectedAddressLat) {
          this.selectedAddressLat = place.geometry.location.lat();
        }

        if (this.content.selectedAddressLng) {
          this.selectedAddressLng = place.geometry.location.lng();
        }
      }
    },

    // Display error message
    showError(message) {
      this.hasError = true;
      this.errorMessage = message;
    },
  },
};
</script>

<style lang="scss" scoped>
.google-maps-autocomplete {
  position: relative;
  width: 100%;

  &-input {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 16px;
    outline: none;
    transition: border-color 0.2s ease;

    &:focus {
      border-color: #4285f4;
      box-shadow: 0 0 0 1px rgba(66, 133, 244, 0.2);
    }

    &.google-maps-autocomplete-error {
      border-color: #ea4335;
    }
  }

  &-error-message {
    color: #ea4335;
    font-size: 12px;
    margin-top: 4px;
  }
}

// Customize Google's autocomplete dropdown styling
:deep(.pac-container) {
  border-radius: 4px;
  margin-top: 2px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

:deep(.pac-item) {
  padding: 8px 10px;
  cursor: pointer;
}

:deep(.pac-item:hover) {
  background-color: #f8f9fa;
}
</style>
