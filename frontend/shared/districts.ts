/** The 64 districts of Bangladesh. Labels (en + bn) live in src/data/content.ts. */
export const DISTRICT_IDS = [
  'bagerhat', 'bandarban', 'barguna', 'barishal', 'bhola', 'bogura', 'brahmanbaria', 'chandpur',
  'chapainawabganj', 'chattogram', 'chuadanga', 'coxsbazar', 'cumilla', 'dhaka', 'dinajpur', 'faridpur',
  'feni', 'gaibandha', 'gazipur', 'gopalganj', 'habiganj', 'jamalpur', 'jashore', 'jhalokati',
  'jhenaidah', 'joypurhat', 'khagrachhari', 'khulna', 'kishoreganj', 'kurigram', 'kushtia', 'lakshmipur',
  'lalmonirhat', 'madaripur', 'magura', 'manikganj', 'meherpur', 'moulvibazar', 'munshiganj', 'mymensingh',
  'naogaon', 'narail', 'narayanganj', 'narsingdi', 'natore', 'netrokona', 'nilphamari', 'noakhali',
  'pabna', 'panchagarh', 'patuakhali', 'pirojpur', 'rajbari', 'rajshahi', 'rangamati', 'rangpur',
  'satkhira', 'shariatpur', 'sherpur', 'sirajganj', 'sunamganj', 'sylhet', 'tangail', 'thakurgaon',
] as const

export type DistrictId = (typeof DISTRICT_IDS)[number]
