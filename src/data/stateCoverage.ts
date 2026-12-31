// Generated from /workspace/consumer-property-datasets/us_50state_zip_contractor_triggers.csv
// (33,642 US ZIP codes, 3,125 counties, 50 states + DC; Census ACS 2024, NOAA Storm Events 2025-2026)
// plus verified local permit / new-mover / homeowner dataset counts from /workspace/tnds-ops/datasets.json.
// Aggregate coverage only - no owner names or street addresses.

export type LocalSignal = { area: string; count: number };

export type StateCoverage = {
  code: string;
  name: string;
  zips: number;
  counties: number;
  housingUnits: number;
  ownerOccupiedUnits: number;
  stormZips: number;
  hailZips: number;
  winterZips: number;
  housingBuiltBefore2000: number;
  topCities: string[];
  localPermits: LocalSignal[];
  localMovers: LocalSignal[];
  localHomeowners: LocalSignal[];
};

export const STATE_COVERAGE: StateCoverage[] = [
  {
    "code": "AK",
    "name": "Alaska",
    "zips": 245,
    "counties": 30,
    "housingUnits": 326499,
    "ownerOccupiedUnits": 180824,
    "stormZips": 153,
    "hailZips": 7,
    "winterZips": 236,
    "housingBuiltBefore2000": 241850,
    "topCities": [
      "Anchorage",
      "Fairbanks",
      "Wasilla",
      "Juneau"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "AL",
    "name": "Alabama",
    "zips": 656,
    "counties": 67,
    "housingUnits": 2337183,
    "ownerOccupiedUnits": 1402102,
    "stormZips": 653,
    "hailZips": 542,
    "winterZips": 656,
    "housingBuiltBefore2000": 1668696,
    "topCities": [
      "Birmingham",
      "Mobile",
      "Huntsville",
      "Montgomery"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "AR",
    "name": "Arkansas",
    "zips": 614,
    "counties": 75,
    "housingUnits": 1394588,
    "ownerOccupiedUnits": 800934,
    "stormZips": 607,
    "hailZips": 553,
    "winterZips": 614,
    "housingBuiltBefore2000": 973454,
    "topCities": [
      "Little Rock",
      "Fayetteville",
      "Fort Smith",
      "Hot Springs"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "AZ",
    "name": "Arizona",
    "zips": 417,
    "counties": 15,
    "housingUnits": 3193111,
    "ownerOccupiedUnits": 1924165,
    "stormZips": 417,
    "hailZips": 367,
    "winterZips": 407,
    "housingBuiltBefore2000": 2018033,
    "topCities": [
      "Phoenix",
      "Tucson",
      "Mesa",
      "Scottsdale"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "CA",
    "name": "California",
    "zips": 1803,
    "counties": 58,
    "housingUnits": 14644101,
    "ownerOccupiedUnits": 7567454,
    "stormZips": 1648,
    "hailZips": 300,
    "winterZips": 1204,
    "housingBuiltBefore2000": 11853268,
    "topCities": [
      "Los Angeles",
      "San Diego",
      "San Francisco",
      "San Jose"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "CO",
    "name": "Colorado",
    "zips": 528,
    "counties": 64,
    "housingUnits": 2589220,
    "ownerOccupiedUnits": 1571858,
    "stormZips": 497,
    "hailZips": 400,
    "winterZips": 525,
    "housingBuiltBefore2000": 1750225,
    "topCities": [
      "Denver",
      "Colorado Springs",
      "Aurora",
      "Littleton"
    ],
    "localPermits": [],
    "localMovers": [
      {
        "area": "Denver recent home buyers 2025-2026",
        "count": 28416
      }
    ],
    "localHomeowners": [
      {
        "area": "Denver homeowner trigger dataset",
        "count": 210708
      }
    ]
  },
  {
    "code": "CT",
    "name": "Connecticut",
    "zips": 288,
    "counties": 8,
    "housingUnits": 1541822,
    "ownerOccupiedUnits": 952989,
    "stormZips": 288,
    "hailZips": 175,
    "winterZips": 288,
    "housingBuiltBefore2000": 1351632,
    "topCities": [
      "New Haven",
      "Bridgeport",
      "Stamford",
      "Hartford"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "DC",
    "name": "District of Columbia",
    "zips": 57,
    "counties": 1,
    "housingUnits": 361014,
    "ownerOccupiedUnits": 134683,
    "stormZips": 57,
    "hailZips": 0,
    "winterZips": 57,
    "housingBuiltBefore2000": 274635,
    "topCities": [
      "Washington"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "DE",
    "name": "Delaware",
    "zips": 68,
    "counties": 3,
    "housingUnits": 464408,
    "ownerOccupiedUnits": 293565,
    "stormZips": 68,
    "hailZips": 22,
    "winterZips": 68,
    "housingBuiltBefore2000": 312527,
    "topCities": [
      "Wilmington",
      "Newark",
      "Dover",
      "New Castle"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "FL",
    "name": "Florida",
    "zips": 1013,
    "counties": 67,
    "housingUnits": 10256444,
    "ownerOccupiedUnits": 5918621,
    "stormZips": 969,
    "hailZips": 730,
    "winterZips": 648,
    "housingBuiltBefore2000": 6946905,
    "topCities": [
      "Miami",
      "Orlando",
      "Jacksonville",
      "Fort Lauderdale"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "GA",
    "name": "Georgia",
    "zips": 751,
    "counties": 159,
    "housingUnits": 4541815,
    "ownerOccupiedUnits": 2676367,
    "stormZips": 714,
    "hailZips": 366,
    "winterZips": 751,
    "housingBuiltBefore2000": 2946010,
    "topCities": [
      "Atlanta",
      "Marietta",
      "Savannah",
      "Augusta"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "HI",
    "name": "Hawaii",
    "zips": 97,
    "counties": 5,
    "housingUnits": 567896,
    "ownerOccupiedUnits": 310247,
    "stormZips": 85,
    "hailZips": 0,
    "winterZips": 0,
    "housingBuiltBefore2000": 445341,
    "topCities": [
      "Honolulu",
      "Ewa Beach",
      "Waipahu",
      "Hilo"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "IA",
    "name": "Iowa",
    "zips": 970,
    "counties": 99,
    "housingUnits": 1438005,
    "ownerOccupiedUnits": 943586,
    "stormZips": 970,
    "hailZips": 961,
    "winterZips": 970,
    "housingBuiltBefore2000": 1125767,
    "topCities": [
      "Des Moines",
      "Cedar Rapids",
      "Davenport",
      "Iowa City"
    ],
    "localPermits": [
      {
        "area": "Cedar Rapids (Linn County)",
        "count": 10377
      }
    ],
    "localMovers": [
      {
        "area": "Recent home closings (Scott, Linn, Johnson counties)",
        "count": 15236
      }
    ],
    "localHomeowners": [
      {
        "area": "Des Moines/Polk County homeowner trigger dataset",
        "count": 161082
      }
    ]
  },
  {
    "code": "ID",
    "name": "Idaho",
    "zips": 280,
    "counties": 44,
    "housingUnits": 794921,
    "ownerOccupiedUnits": 514349,
    "stormZips": 264,
    "hailZips": 120,
    "winterZips": 280,
    "housingBuiltBefore2000": 505177,
    "topCities": [
      "Boise",
      "Meridian",
      "Nampa",
      "Idaho Falls"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "IL",
    "name": "Illinois",
    "zips": 1396,
    "counties": 102,
    "housingUnits": 5457434,
    "ownerOccupiedUnits": 3378896,
    "stormZips": 1396,
    "hailZips": 1351,
    "winterZips": 1396,
    "housingBuiltBefore2000": 4536597,
    "topCities": [
      "Chicago",
      "Rockford",
      "Springfield",
      "Aurora"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": [
      {
        "area": "Chicago/Cook County homeowner trigger dataset",
        "count": 432809
      }
    ]
  },
  {
    "code": "IN",
    "name": "Indiana",
    "zips": 807,
    "counties": 92,
    "housingUnits": 2976568,
    "ownerOccupiedUnits": 1916243,
    "stormZips": 807,
    "hailZips": 701,
    "winterZips": 807,
    "housingBuiltBefore2000": 2322443,
    "topCities": [
      "Indianapolis",
      "Fort Wayne",
      "Evansville",
      "South Bend"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "KS",
    "name": "Kansas",
    "zips": 704,
    "counties": 105,
    "housingUnits": 1293534,
    "ownerOccupiedUnits": 788308,
    "stormZips": 698,
    "hailZips": 683,
    "winterZips": 704,
    "housingBuiltBefore2000": 1024525,
    "topCities": [
      "Wichita",
      "Overland Park",
      "Topeka",
      "Kansas City"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "KY",
    "name": "Kentucky",
    "zips": 779,
    "counties": 120,
    "housingUnits": 2020485,
    "ownerOccupiedUnits": 1239857,
    "stormZips": 779,
    "hailZips": 665,
    "winterZips": 779,
    "housingBuiltBefore2000": 1508540,
    "topCities": [
      "Louisville",
      "Lexington",
      "Bowling Green",
      "Owensboro"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "LA",
    "name": "Louisiana",
    "zips": 539,
    "counties": 64,
    "housingUnits": 2108420,
    "ownerOccupiedUnits": 1215982,
    "stormZips": 539,
    "hailZips": 405,
    "winterZips": 539,
    "housingBuiltBefore2000": 1518521,
    "topCities": [
      "New Orleans",
      "Baton Rouge",
      "Shreveport",
      "Lafayette"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "MA",
    "name": "Massachusetts",
    "zips": 539,
    "counties": 14,
    "housingUnits": 3030341,
    "ownerOccupiedUnits": 1741116,
    "stormZips": 536,
    "hailZips": 375,
    "winterZips": 539,
    "housingBuiltBefore2000": 2594975,
    "topCities": [
      "Boston",
      "Worcester",
      "Springfield",
      "Cambridge"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "MD",
    "name": "Maryland",
    "zips": 477,
    "counties": 24,
    "housingUnits": 2560579,
    "ownerOccupiedUnits": 1597383,
    "stormZips": 477,
    "hailZips": 358,
    "winterZips": 477,
    "housingBuiltBefore2000": 2024608,
    "topCities": [
      "Baltimore",
      "Silver Spring",
      "Frederick",
      "Rockville"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "ME",
    "name": "Maine",
    "zips": 427,
    "counties": 16,
    "housingUnits": 752365,
    "ownerOccupiedUnits": 443745,
    "stormZips": 427,
    "hailZips": 139,
    "winterZips": 427,
    "housingBuiltBefore2000": 595228,
    "topCities": [
      "Portland",
      "Bangor",
      "Lewiston",
      "Augusta"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "MI",
    "name": "Michigan",
    "zips": 992,
    "counties": 83,
    "housingUnits": 4622129,
    "ownerOccupiedUnits": 2984158,
    "stormZips": 990,
    "hailZips": 833,
    "winterZips": 992,
    "housingBuiltBefore2000": 3874461,
    "topCities": [
      "Detroit",
      "Grand Rapids",
      "Lansing",
      "Ann Arbor"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "MN",
    "name": "Minnesota",
    "zips": 880,
    "counties": 87,
    "housingUnits": 2544709,
    "ownerOccupiedUnits": 1666607,
    "stormZips": 880,
    "hailZips": 871,
    "winterZips": 880,
    "housingBuiltBefore2000": 1940830,
    "topCities": [
      "Minneapolis",
      "Saint Paul",
      "Rochester",
      "Duluth"
    ],
    "localPermits": [
      {
        "area": "Minneapolis (Hennepin County)",
        "count": 42196
      }
    ],
    "localMovers": [
      {
        "area": "Recent home closings (Hennepin, Ramsey + 8 more counties)",
        "count": 33253
      }
    ],
    "localHomeowners": [
      {
        "area": "Minneapolis, St. Paul/Ramsey & Rochester/Olmsted homeowner datasets",
        "count": 284088
      }
    ]
  },
  {
    "code": "MO",
    "name": "Missouri",
    "zips": 1035,
    "counties": 115,
    "housingUnits": 2825588,
    "ownerOccupiedUnits": 1708494,
    "stormZips": 1035,
    "hailZips": 922,
    "winterZips": 1035,
    "housingBuiltBefore2000": 2185899,
    "topCities": [
      "Saint Louis",
      "Kansas City",
      "Springfield",
      "Columbia"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "MS",
    "name": "Mississippi",
    "zips": 427,
    "counties": 82,
    "housingUnits": 1340895,
    "ownerOccupiedUnits": 801742,
    "stormZips": 427,
    "hailZips": 355,
    "winterZips": 427,
    "housingBuiltBefore2000": 947058,
    "topCities": [
      "Jackson",
      "Gulfport",
      "Hattiesburg",
      "Brandon"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "MT",
    "name": "Montana",
    "zips": 369,
    "counties": 56,
    "housingUnits": 528882,
    "ownerOccupiedUnits": 317691,
    "stormZips": 369,
    "hailZips": 310,
    "winterZips": 369,
    "housingBuiltBefore2000": 380447,
    "topCities": [
      "Billings",
      "Missoula",
      "Bozeman",
      "Great Falls"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "NC",
    "name": "North Carolina",
    "zips": 853,
    "counties": 100,
    "housingUnits": 4895698,
    "ownerOccupiedUnits": 2853523,
    "stormZips": 853,
    "hailZips": 602,
    "winterZips": 853,
    "housingBuiltBefore2000": 3176987,
    "topCities": [
      "Charlotte",
      "Raleigh",
      "Greensboro",
      "Durham"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "ND",
    "name": "North Dakota",
    "zips": 389,
    "counties": 53,
    "housingUnits": 376937,
    "ownerOccupiedUnits": 207857,
    "stormZips": 389,
    "hailZips": 366,
    "winterZips": 389,
    "housingBuiltBefore2000": 255520,
    "topCities": [
      "Fargo",
      "Bismarck",
      "Grand Forks",
      "Minot"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "NE",
    "name": "Nebraska",
    "zips": 586,
    "counties": 93,
    "housingUnits": 863762,
    "ownerOccupiedUnits": 531100,
    "stormZips": 586,
    "hailZips": 543,
    "winterZips": 586,
    "housingBuiltBefore2000": 666064,
    "topCities": [
      "Omaha",
      "Lincoln",
      "Bellevue",
      "Grand Island"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "NH",
    "name": "New Hampshire",
    "zips": 246,
    "counties": 10,
    "housingUnits": 647773,
    "ownerOccupiedUnits": 404281,
    "stormZips": 246,
    "hailZips": 230,
    "winterZips": 246,
    "housingBuiltBefore2000": 520621,
    "topCities": [
      "Manchester",
      "Nashua",
      "Concord",
      "Dover"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "NJ",
    "name": "New Jersey",
    "zips": 598,
    "counties": 21,
    "housingUnits": 3791354,
    "ownerOccupiedUnits": 2239128,
    "stormZips": 598,
    "hailZips": 252,
    "winterZips": 598,
    "housingBuiltBefore2000": 3166801,
    "topCities": [
      "Jersey City",
      "Newark",
      "Trenton",
      "Toms River"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "NM",
    "name": "New Mexico",
    "zips": 372,
    "counties": 33,
    "housingUnits": 956748,
    "ownerOccupiedUnits": 585895,
    "stormZips": 371,
    "hailZips": 305,
    "winterZips": 369,
    "housingBuiltBefore2000": 714982,
    "topCities": [
      "Albuquerque",
      "Santa Fe",
      "Las Cruces",
      "Rio Rancho"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "NV",
    "name": "Nevada",
    "zips": 180,
    "counties": 17,
    "housingUnits": 1326245,
    "ownerOccupiedUnits": 721082,
    "stormZips": 177,
    "hailZips": 128,
    "winterZips": 177,
    "housingBuiltBefore2000": 776205,
    "topCities": [
      "Las Vegas",
      "Henderson",
      "Reno",
      "North Las Vegas"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "NY",
    "name": "New York",
    "zips": 1826,
    "counties": 62,
    "housingUnits": 8564705,
    "ownerOccupiedUnits": 4182154,
    "stormZips": 1817,
    "hailZips": 1009,
    "winterZips": 1826,
    "housingBuiltBefore2000": 7494350,
    "topCities": [
      "Brooklyn",
      "New York",
      "Bronx",
      "Buffalo"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "OH",
    "name": "Ohio",
    "zips": 1233,
    "counties": 88,
    "housingUnits": 5292362,
    "ownerOccupiedUnits": 3267904,
    "stormZips": 1233,
    "hailZips": 1155,
    "winterZips": 1233,
    "housingBuiltBefore2000": 4422256,
    "topCities": [
      "Columbus",
      "Cincinnati",
      "Cleveland",
      "Dayton"
    ],
    "localPermits": [],
    "localMovers": [
      {
        "area": "Columbus/Franklin & Cleveland/Cuyahoga recent home buyers 2025-2026",
        "count": 114202
      }
    ],
    "localHomeowners": [
      {
        "area": "Columbus/Franklin & Cleveland/Cuyahoga homeowner trigger dataset",
        "count": 783380
      }
    ]
  },
  {
    "code": "OK",
    "name": "Oklahoma",
    "zips": 664,
    "counties": 77,
    "housingUnits": 1775087,
    "ownerOccupiedUnits": 1027817,
    "stormZips": 664,
    "hailZips": 658,
    "winterZips": 664,
    "housingBuiltBefore2000": 1305524,
    "topCities": [
      "Oklahoma City",
      "Tulsa",
      "Edmond",
      "Norman"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "OR",
    "name": "Oregon",
    "zips": 428,
    "counties": 36,
    "housingUnits": 1858000,
    "ownerOccupiedUnits": 1088016,
    "stormZips": 264,
    "hailZips": 63,
    "winterZips": 423,
    "housingBuiltBefore2000": 1378680,
    "topCities": [
      "Portland",
      "Salem",
      "Eugene",
      "Beaverton"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "PA",
    "name": "Pennsylvania",
    "zips": 1833,
    "counties": 67,
    "housingUnits": 5806452,
    "ownerOccupiedUnits": 3656971,
    "stormZips": 1829,
    "hailZips": 1293,
    "winterZips": 1833,
    "housingBuiltBefore2000": 4977948,
    "topCities": [
      "Philadelphia",
      "Pittsburgh",
      "Reading",
      "Erie"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "RI",
    "name": "Rhode Island",
    "zips": 81,
    "counties": 5,
    "housingUnits": 485997,
    "ownerOccupiedUnits": 281044,
    "stormZips": 73,
    "hailZips": 42,
    "winterZips": 81,
    "housingBuiltBefore2000": 434781,
    "topCities": [
      "Providence",
      "Warwick",
      "Pawtucket",
      "Cranston"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "SC",
    "name": "South Carolina",
    "zips": 424,
    "counties": 46,
    "housingUnits": 2443039,
    "ownerOccupiedUnits": 1522121,
    "stormZips": 424,
    "hailZips": 318,
    "winterZips": 424,
    "housingBuiltBefore2000": 1546135,
    "topCities": [
      "Columbia",
      "Greenville",
      "Charleston",
      "Myrtle Beach"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "SD",
    "name": "South Dakota",
    "zips": 375,
    "counties": 66,
    "housingUnits": 408315,
    "ownerOccupiedUnits": 250402,
    "stormZips": 375,
    "hailZips": 370,
    "winterZips": 375,
    "housingBuiltBefore2000": 287247,
    "topCities": [
      "Sioux Falls",
      "Rapid City",
      "Aberdeen",
      "Watertown"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "TN",
    "name": "Tennessee",
    "zips": 638,
    "counties": 95,
    "housingUnits": 3146562,
    "ownerOccupiedUnits": 1890677,
    "stormZips": 638,
    "hailZips": 596,
    "winterZips": 638,
    "housingBuiltBefore2000": 2178702,
    "topCities": [
      "Memphis",
      "Nashville",
      "Knoxville",
      "Chattanooga"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "TX",
    "name": "Texas",
    "zips": 1989,
    "counties": 254,
    "housingUnits": 12127958,
    "ownerOccupiedUnits": 6879135,
    "stormZips": 1973,
    "hailZips": 1837,
    "winterZips": 1984,
    "housingBuiltBefore2000": 7365253,
    "topCities": [
      "Houston",
      "San Antonio",
      "Dallas",
      "Austin"
    ],
    "localPermits": [],
    "localMovers": [
      {
        "area": "Austin/Travis & Dallas/Dallas County recent home buyers 2025-2026",
        "count": 108292
      }
    ],
    "localHomeowners": [
      {
        "area": "Austin/Travis & Dallas/Dallas County homeowner trigger dataset",
        "count": 987120
      }
    ]
  },
  {
    "code": "UT",
    "name": "Utah",
    "zips": 299,
    "counties": 29,
    "housingUnits": 1228486,
    "ownerOccupiedUnits": 793872,
    "stormZips": 293,
    "hailZips": 131,
    "winterZips": 259,
    "housingBuiltBefore2000": 755255,
    "topCities": [
      "Salt Lake City",
      "Ogden",
      "Saint George",
      "Sandy"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "VA",
    "name": "Virginia",
    "zips": 903,
    "counties": 115,
    "housingUnits": 3684877,
    "ownerOccupiedUnits": 2266683,
    "stormZips": 903,
    "hailZips": 562,
    "winterZips": 903,
    "housingBuiltBefore2000": 2710225,
    "topCities": [
      "Virginia Beach",
      "Richmond",
      "Alexandria",
      "Arlington"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "VT",
    "name": "Vermont",
    "zips": 265,
    "counties": 14,
    "housingUnits": 339042,
    "ownerOccupiedUnits": 200079,
    "stormZips": 265,
    "hailZips": 195,
    "winterZips": 265,
    "housingBuiltBefore2000": 278647,
    "topCities": [
      "Burlington",
      "Rutland",
      "Essex Junction",
      "South Burlington"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "WA",
    "name": "Washington",
    "zips": 605,
    "counties": 39,
    "housingUnits": 3306591,
    "ownerOccupiedUnits": 1954771,
    "stormZips": 471,
    "hailZips": 12,
    "winterZips": 588,
    "housingBuiltBefore2000": 2333468,
    "topCities": [
      "Seattle",
      "Spokane",
      "Tacoma",
      "Vancouver"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "WI",
    "name": "Wisconsin",
    "zips": 783,
    "counties": 72,
    "housingUnits": 2778629,
    "ownerOccupiedUnits": 1682246,
    "stormZips": 783,
    "hailZips": 743,
    "winterZips": 783,
    "housingBuiltBefore2000": 2193702,
    "topCities": [
      "Milwaukee",
      "Madison",
      "Green Bay",
      "Eau Claire",
      "Wausau",
      "Racine"
    ],
    "localPermits": [
      {
        "area": "Eau Claire County",
        "count": 930
      }
    ],
    "localMovers": [
      {
        "area": "Statewide, all 72 counties (new movers, Oct-Nov 2026)",
        "count": 15292
      }
    ],
    "localHomeowners": [
      {
        "area": "Milwaukee, Madison/Dane, Green Bay/Brown, Eau Claire & Chippewa homeowner trigger datasets",
        "count": 348744
      }
    ]
  },
  {
    "code": "WV",
    "name": "West Virginia",
    "zips": 738,
    "counties": 55,
    "housingUnits": 861174,
    "ownerOccupiedUnits": 545491,
    "stormZips": 738,
    "hailZips": 522,
    "winterZips": 738,
    "housingBuiltBefore2000": 693095,
    "topCities": [
      "Charleston",
      "Morgantown",
      "Huntington",
      "Martinsburg"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  },
  {
    "code": "WY",
    "name": "Wyoming",
    "zips": 176,
    "counties": 23,
    "housingUnits": 270559,
    "ownerOccupiedUnits": 170360,
    "stormZips": 176,
    "hailZips": 138,
    "winterZips": 176,
    "housingBuiltBefore2000": 199610,
    "topCities": [
      "Cheyenne",
      "Casper",
      "Gillette",
      "Laramie"
    ],
    "localPermits": [],
    "localMovers": [],
    "localHomeowners": []
  }
];
