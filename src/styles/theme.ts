'use client'

import { createTheme } from '@mui/material/styles'
const colorSet = {
  primaryGreen: '#2CB744',
  secondaryGreen: '#2CB744',
  primaryBlue: '#258592',
  secondaryBlue: '#30666E',
  primaryOrange: '#EF913A',
  secondaryOrange: '#B37E4D',
  primaryRed: '#d32f2f',
  secondaryRed: '#B3554D',
  primaryBlack: '#4b566b',
  primaryWhite: '#ffffff'
}

export { colorSet }

const theme = createTheme({
  palette: {
    primary: {
      main: colorSet.primaryBlue
    },
    secondary: {
      main: colorSet.primaryGreen
    }
  },
  components: {
    MuiTypography: {
      styleOverrides: {
        root: {
          fontFamily: 'Roboto mono, sans-serif',
          fontSize: '14px',
          color: '#4b566b',
          fontWeight: 500
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          minWidth: '100px',
          height: '40px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '12px 24px',
          borderRadius: '4px',
          textTransform: 'capitalize',
          fontFamily: "'Roboto mono', sans-serif",
          fontWeight: 700,
          fontSize: '14px',
          lineHeight: '16px',
          boxShadow: 'none !important',
          '.MuiSvgIcon-root ': { fill: colorSet.secondaryBlue }
        },
        contained: {
          backgroundColor: colorSet.primaryBlue,
          color: 'white',
          '&:hover': {
            backgroundColor: colorSet.secondaryBlue
          },
          ':active': { backgroundColor: '#258592de' },
          ':focus': {
            backgroundColor: '#258592de'
          }
        },
        outlined: {
          backgroundColor: colorSet.primaryWhite,
          color: colorSet.secondaryBlue,
          border: '2px solid #30666E'
          // '&:hover': {
          //   backgroundColor: colorSet.secondaryGreen
          // },
          // ':active': { backgroundColor: '#2585929a' },
          // ':focus': {
          //   backgroundColor: '#2585922d'
          // }
        }
        // text: {
        //   color: '#00629A',
        //   '&:hover': {
        //     backgroundColor: 'rgba(0, 98, 154, 0.04)',
        //   },
        // },
      }
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          minHeight: 48,
          padding: '0 20px',
          '&.Mui-selected': {
            backgroundColor: '#2585925c'
          }
        }
      }
    },
    MuiListItemIcon: {
      styleOverrides: {
        root: {
          minWidth: 0,
          justifyContent: 'center'
        }
      }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          width: '100%',
          minWidth: 0,
          justifyContent: 'center',
          '& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button': {
            display: 'none'
          },
          '& input[type=number]': {
            MozAppearance: 'textfield'
          }
        }
      }
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          width: '100%'
        }
      }
    },
    MuiList: {
      styleOverrides: {
        root: {
          maxHeight: '300px'
        }
      }
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          color: colorSet.primaryRed,
          position: 'absolute',
          right: 0,
          bottom: '-20px',
          marginRight: 0
        }
      }
    },
    MuiInputBase: {
      styleOverrides: {
        root: {
          // fontFamily: 'Roboto mono, sans-serif',
          backgroundColor: colorSet.primaryWhite
        }
      }
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          maxWidth: '450px'
        }
      }
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          fontSize: '14px',
          fontWeight: 400,
          color: colorSet.primaryBlack
        },
        head: {
          fontSize: '14px',
          fontWeight: 700,
          textTransform: 'capitalize',
          color: colorSet.primaryBlack
        }
      }
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          transition: '0.3s all',
          '&:hover': {
            scale: 1.1,
            backgroundColor: '#2585926b'
          }
        }
      }
    },
    MuiModal: {
      styleOverrides: {
        root: {
          overflowY: 'scroll'
        }
      }
    },
    MuiFormControl: {
      styleOverrides: {
        root: {
          width: '100%'
        }
      }
    },
    MuiFormControlLabel: {
      styleOverrides: {
        root: {
          textTransform: 'capitalize'
        }
      }
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:last-child td, &:last-child th': { borderBottom: 0 }
        }
      }
    }
    // MuiOutlinedInput: {
    //   styleOverrides: {
    //     root: {
    //       minHeight: '40px',
    //       fontFamily: 'inherit',
    //       input: {
    //         padding: '5px 10px',
    //         transform: 'translateY(2px)'
    //       },
    //       ['& .${outlinedInputClasses.notchedOutline}']: {
    //         border: '1px solid #E3E3EA'
    //       }
    //     }
    //   }
    // },
    // MuiSelect: {
    //   styleOverrides: {
    //     select: {
    //       padding: '8px 3px',
    //       transform: 'translateY(2px)'
    //     }
    //   }
    // },
    // MuiDialog: {
    //   styleOverrides: {
    //     root: {
    //       top: 'auto',
    //       bottom: '10px',
    //       left: 'auto',
    //       right: '10px',
    //       '& .MuiPaper-root': {
    //         borderRadius: '10px',
    //         '@media (max-width: 500px)': {
    //           width: '100%',
    //           maxWidth: '350px',
    //           margin: '10px 0'
    //         }
    //       },
    //       '@media (max-width: 500px)': {
    //         left: '20px',
    //         right: '20px'
    //       }
    //     }
    //   }
    // },
    // MuiSlider: {
    //   styleOverrides: {
    //     root: {
    //       color: '#535E6C'
    //     }
    //   }
    // },
    // MuiCheckbox: {
    //   styleOverrides: {
    //     root: {
    //       padding: 3,
    //       '@media (max-width: 991px)': {
    //         padding: `0 6px`
    //       }
    //     }
    //   }
    // },
    // MuiRadio: {
    //   styleOverrides: {
    //     root: {
    //       '&.Mui-checked': {
    //         color: 'rgba(236, 70, 18, 1)'
    //       }
    //     }
    //   }
    // },
    // MuiInputLabel: {
    //   styleOverrides: {
    //     root: {
    //       top: '-3px !important'
    //     }
    //   }
    // },
    // MuiTablePagination: {
    //   styleOverrides: {
    //     actions: {
    //       Button: {
    //         display: 'inline-flex',
    //         background: 'transparent',
    //         justifyContent: 'center',
    //         alignItems: 'center',
    //         padding: '8px'
    //       }
    //     }
    //   }
    // },
    // MuiCardContent: {
    //   styleOverrides: {
    //     root: {
    //       padding: '0',
    //       ':last-child': {
    //         padding: '0'
    //       }
    //     }
    //   }
    // },
    // MuiInputAdornment: {
    //   styleOverrides: {
    //     root: {
    //       marginLeft: 0,
    //       '.MuiButtonBase-root': {
    //         marginRight: 0
    //       }
    //     }
    //   }
    // },
    // MuiInputBase: {
    //   styleOverrides: {
    //     root: {
    //       '&::before': {
    //         borderBottom: `1px solid ${colorSet.primaryGrey} !important`
    //       }
    //     },
    //     input: {
    //       fontWeight: 500,
    //       fontSize: '14px',
    //       padding: '9.5px 3px',
    //       color: mainColor,
    //       minHeight: 'inherit',
    //       transform: 'translateY(2px)',
    //       '&:focus': {
    //         backgroundColor: 'unset'
    //       }
    //     }
    //   }
    // },
    // MuiStepLabel: {
    //   styleOverrides: {
    //     root: {
    //       '& .MuiStepLabel-label.MuiStepLabel-alternativeLabel': {
    //         fontWeight: 400,
    //         fontSize: '14px',
    //         marginTop: 0,
    //         '&.Mui-active': {
    //           fontWeight: 700
    //         }
    //       }
    //     }
    //   }
    // },
    // MuiStepConnector: {
    //   styleOverrides: {
    //     root: {
    //       top: '37px',
    //       left: 'calc(-50% + 12px)',
    //       right: 'calc(50% + 12px)'
    //     }
    //   }
    // },
    // MuiStepIcon: {
    //   styleOverrides: {
    //     root: {
    //       color: '#FFFFFF',
    //       border: '1.5px solid #CCCCCC',
    //       borderRadius: '50%',
    //       '&.Mui-active': {
    //         color: '#C2FF45 !important',
    //         border: `1.5px solid ${colorSet.secondaryBlue}`,
    //         borderRadius: '50%',
    //         backgroundColor: `${colorSet.secondaryBlue}`,
    //         '& text': {
    //           fill: `${colorSet.secondaryBlue}`,
    //           fontWeight: 700
    //         }
    //       },
    //       '&.Mui-completed': {
    //         color: '#C2FF45 !important',
    //         border: `1.5px solid ${colorSet.secondaryBlue}`,
    //         borderRadius: '50%',
    //         backgroundColor: `${colorSet.secondaryBlue}`
    //       }
    //     },
    //     text: {
    //       fontWeight: 500,
    //       fontSize: '14px',
    //       lineHeight: '26px',
    //       textAlign: 'center',
    //       fill: '#8891A4'
    //     }
    //   }
    // }
  }
})

export default theme
