import { images } from "../constants/images";

export const mockProfiles = [
  {
    id: "1",
    name: "Priya Sharma",
    age: 28,
    location: "Thane, Maharashtra",
    image: [images.Profile_1, images.Profile_2, images.Profile_3],
    dob: "06/06/1998",
    height: "5.6",
    maritalStatus: "Never Married",
    bloodGroup: "O+",
    placeOfBirth: "Mumbai",
    timeOfBirth: "10:30 AM",
    complexion: "Fair",
    motherTongue: "Marathi",
    religion: "Hindu",
    caste: "Sutar",
    subCaste: "Panchal",
    gender: "female",

    // Family Information
    fatherName: "Rajesh Sharma",
    motherName: "Sunita Sharma",
    nativePlace: "Pune",

    // Professional Details
    education: "B.Sc Physics",
    educationDetails: "Mumbai University",
    occupation: "Software Developer",
    occupationDetails: "Working in IT Company",

    // Contact Details
    mobileNumber: "9876543210",
    alternateNumber: "9876543211",
    email: "priya@gmail.com",
    address: "Thane, Maharashtra",

    // Horoscope
    gothra: "Kashyap",
    star: "Rohini",
    moonsign: "Vrishabha",
    yoni: "Sarpa",
    devak: "Bamboo",
    gan: "Manushya",
    nadi: "Madhya",
    horoscopeMatch: "Yes",
    manglik: "No",
  },
  {
    id: "2",
    name: "Sneha Patil",
    age: 26,
    location: "Dombivli, Maharashtra",
    image: [images.Profile_2, images.Profile_3, images.Profile_4],
    dob: "06/06/1990",
    height: "5.6",
    education: "B.Sc Physics",
    // isMember: true,
  },
  {
    id: "3",
    name: "Priya Sharma",
    age: 28,
    location: "Thane, Maharashtra",
    image: [images.Profile_3, images.Profile_4, images.Profile_1],
    dob: "06/06/1990",
    height: "5.6",
    education: "B.Sc Physics",
    // isMember: true,
  },
  {
    id: "4",
    name: "Sneha Patil",
    age: 26,
    location: "Dombivli, Maharashtra",
    image: [images.Profile_4],
    dob: "06/06/1990",
    height: "5.6",
    education: "B.Sc Physics",
    // isMember: true,
  },
];
