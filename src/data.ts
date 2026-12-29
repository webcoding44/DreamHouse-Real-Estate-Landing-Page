const img = (id: number, w = 900, h = 640) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=${h}&w=${w}`;

export type Property = {
  id: number;
  title: string;
  price: string;
  location: string;
  image: string;
  beds: number;
  baths: number;
  cars: number;
  sqft: string;
};

export const properties: Property[] = [
  {
    id: 1,
    title: "Oceanview Villa",
    price: "$2,450,000",
    location: "Malibu, CA",
    image: img(323780),
    beds: 4,
    baths: 4.5,
    cars: 2,
    sqft: "3,500",
  },
  {
    id: 2,
    title: "Downtown Apartment",
    price: "$950,000",
    location: "New York, NY",
    image: img(2030037),
    beds: 2,
    baths: 2,
    cars: 1,
    sqft: "1,200",
  },
  {
    id: 3,
    title: "Greenwood Estate",
    price: "$1,750,000",
    location: "Austin, TX",
    image: img(8082328),
    beds: 5,
    baths: 3.5,
    cars: 3,
    sqft: "4,200",
  },
  {
    id: 4,
    title: "City Lights Residence",
    price: "$1,150,000",
    location: "Miami, FL",
    image: img(32292374),
    beds: 3,
    baths: 2,
    cars: 2,
    sqft: "2,000",
  },
];

export const mapPins = {
  a: img(2091634, 300, 220),
  b: img(7031604, 300, 220),
  c: img(19219055, 300, 220),
};
