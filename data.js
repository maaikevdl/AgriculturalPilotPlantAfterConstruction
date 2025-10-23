var APP_DATA = {
  "scenes": [
    {
      "id": "0-1",
      "name": "1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1440,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.9431332632554383,
          "pitch": -0.023547634776434734,
          "rotation": 0,
          "target": "1-2-caseta"
        },
        {
          "yaw": -0.043049669923389544,
          "pitch": 0.01994424585340937,
          "rotation": 0,
          "target": "2-3-planta-solar"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-2-caseta",
      "name": "2 (caseta)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1440,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.5771362511865306,
          "pitch": -0.039290607624355545,
          "rotation": 0,
          "target": "9-10-bomba"
        },
        {
          "yaw": -0.8552894893938809,
          "pitch": -0.3864386167944538,
          "rotation": 0,
          "target": "2-3-planta-solar"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-3-planta-solar",
      "name": "3 (planta solar)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1440,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.321109279364041,
          "pitch": -0.010847547262867963,
          "rotation": 0,
          "target": "0-1"
        },
        {
          "yaw": 1.632946680207592,
          "pitch": 0.04962580572160036,
          "rotation": 0,
          "target": "3-4-planta-corner"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-4-planta-corner",
      "name": "4 (planta corner)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1440,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.7299872013471074,
          "pitch": 0.0545521043352899,
          "rotation": 0,
          "target": "2-3-planta-solar"
        },
        {
          "yaw": 2.2661955868173456,
          "pitch": 0.07124987828154872,
          "rotation": 0,
          "target": "4-5-corner-balsa"
        },
        {
          "yaw": 0.8295635390939395,
          "pitch": -0.09208895204612588,
          "rotation": 0,
          "target": "9-10-bomba"
        },
        {
          "yaw": 0.1185338824085651,
          "pitch": -0.10675075263235811,
          "rotation": 0,
          "target": "1-2-caseta"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-5-corner-balsa",
      "name": "5 (corner balsa)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1440,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.3611921893934777,
          "pitch": 0.1775309795074005,
          "rotation": 0,
          "target": "3-4-planta-corner"
        },
        {
          "yaw": 0.3314893404571073,
          "pitch": -0.041969040935924795,
          "rotation": 0,
          "target": "5-6-outflow"
        },
        {
          "yaw": -1.3496747275548238,
          "pitch": 0.011862765553576793,
          "rotation": 0,
          "target": "9-10-bomba"
        },
        {
          "yaw": -2.224088911896441,
          "pitch": 0.027025294232377206,
          "rotation": 0,
          "target": "0-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-6-outflow",
      "name": "6 (outflow)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1440,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.6746982928544343,
          "pitch": 0.07019451673969002,
          "rotation": 0,
          "target": "6-7-turbina"
        },
        {
          "yaw": 3.0850543333882516,
          "pitch": 0.20402685638213214,
          "rotation": 0,
          "target": "7-8-hydrant"
        },
        {
          "yaw": 0.7029176631156702,
          "pitch": -0.08189855372654975,
          "rotation": 0,
          "target": "8-9-corner"
        },
        {
          "yaw": -0.7860618927804595,
          "pitch": -0.08084451224849332,
          "rotation": 0,
          "target": "4-5-corner-balsa"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-7-turbina",
      "name": "7 (turbina)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1440,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.9809652695828142,
          "pitch": -0.3416446190082034,
          "rotation": 0,
          "target": "5-6-outflow"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-8-hydrant",
      "name": "8 (hydrant)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1440,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.074410653308542,
          "pitch": -0.025909070487394104,
          "rotation": 0,
          "target": "5-6-outflow"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-9-corner",
      "name": "9 (corner)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1440,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.3858176609208446,
          "pitch": -0.01705719582508891,
          "rotation": 0,
          "target": "9-10-bomba"
        },
        {
          "yaw": -0.365755432790948,
          "pitch": -0.08817418297174306,
          "rotation": 0,
          "target": "5-6-outflow"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-10-bomba",
      "name": "10 (bomba)",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1440,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.0983668506104038,
          "pitch": -0.008554072664090029,
          "rotation": 0,
          "target": "4-5-corner-balsa"
        },
        {
          "yaw": 1.527669618639635,
          "pitch": 0.05098883365529261,
          "rotation": 0,
          "target": "3-4-planta-corner"
        },
        {
          "yaw": -0.6319734043777601,
          "pitch": -0.06610772533904807,
          "rotation": 0,
          "target": "8-9-corner"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
