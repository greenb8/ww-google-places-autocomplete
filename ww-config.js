export default {
  editor: {
    label: {
      en: "Google Maps Address Autocomplete"
    },
    icon: "map-marker",
    customStylePropertiesOrder: ["apiKey", "placeholder", "customStyle"],
    actionBarHtml: "<div><b>Google Maps Address Autocomplete</b><span><small><i>Return address components</i></small></span></div>"
  },
  properties: {
    apiKey: {
      label: {
        en: "Google Maps API Key"
      },
      type: "Text",
      section: "settings",
      bindable: true,
      options: {
        placeholder: "Enter your Google Maps API Key"
      },
      defaultValue: "",
      required: true,
      help: {
        en: "You need a Google Maps API key with Places API enabled"
      }
    },
    placeholder: {
      label: {
        en: "Placeholder text"
      },
      type: "Text",
      multiLang: true,
      responsive: true,
      section: "settings",
      defaultValue: "Enter an address"
    },
    customStyle: {
      hidden: true,
      defaultValue: {
        isWwObject: true,
        type: "ww-text-style"
      }
    },
    // Variable outputs
    selectedAddressFull: {
      label: {
        en: "Full Address"
      },
      section: "variables",
      type: "Variable",
      options: {
        type: "string"
      },
      bindable: true,
      defaultValue: null
    },
    selectedAddressStreet1: {
      label: {
        en: "Street Address"
      },
      section: "variables",
      type: "Variable",
      options: {
        type: "string"
      },
      bindable: true,
      defaultValue: null
    },
    selectedAddressCity: {
      label: {
        en: "City"
      },
      section: "variables",
      type: "Variable",
      options: {
        type: "string"
      },
      bindable: true,
      defaultValue: null
    },
    selectedAddressState: {
      label: {
        en: "State"
      },
      section: "variables",
      type: "Variable",
      options: {
        type: "string"
      },
      bindable: true,
      defaultValue: null
    },
    selectedAddressZipCode: {
      label: {
        en: "Zip / Postal Code"
      },
      section: "variables",
      type: "Variable",
      options: {
        type: "string"
      },
      bindable: true,
      defaultValue: null
    },
    selectedAddressCountry: {
      label: {
        en: "Country"
      },
      section: "variables",
      type: "Variable",
      options: {
        type: "string"
      },
      bindable: true,
      defaultValue: null
    },
    selectedAddressLat: {
      label: {
        en: "Latitude"
      },
      section: "variables",
      type: "Variable",
      options: {
        type: "number"
      },
      bindable: true,
      defaultValue: null
    },
    selectedAddressLng: {
      label: {
        en: "Longitude"
      },
      section: "variables",
      type: "Variable",
      options: {
        type: "number"
      },
      bindable: true,
      defaultValue: null
    }
  }
};
