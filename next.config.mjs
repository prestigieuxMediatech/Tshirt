/** @type {import('next').NextConfig} */
const nextConfig = {
  // Aapka existing React Compiler state optimized rahega
  reactCompiler: true,
  
  // Dev mode mein multi-device network layout synchronization ke liye trailing configuration
  allowedDevOrigins: ['192.168.1.40', 'localhost:3000']
};

export default nextConfig;



















// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   /* config options here */
//   reactCompiler: true,
// };

// export default nextConfig;
