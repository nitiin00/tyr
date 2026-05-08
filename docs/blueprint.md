# **App Name**: HarvestChain Pro

## Core Features:

- User Authentication & Role Management: Implement a secure login system for Farmer, Agro-Processor, Distributor, Retailer, Consumer, and Admin roles using JWT tokens, pre-filled demo credentials, and protected routes to ensure role-specific dashboard access.
- Farmer Harvest Registration: Provide a form for farmers to add new harvest batches, including crop name, quantity (kg), farm location, harvest date, and quality grade, which initiates a transaction on the simulated blockchain.
- QR Code Generation & Linking: Develop a system to generate unique QR codes for each registered batch, embedding key product data and linking to its complete simulated blockchain journey for easy traceability.
- Supply Chain Operations Tracking: Create role-specific dashboards for Agro-Processors, Distributors, and Retailers to log product receipt, update processing details, manage inventory, log shipment locations, and mark deliveries, with updates recorded on the simulated blockchain.
- Consumer Traceability Portal: A public-facing interface where consumers can scan a product's QR code using their mobile device to instantly view the immutable and full supply chain journey and details of the agricultural produce.
- Admin Quality Oversight Dashboard: A centralized dashboard for the OSAMB Officer to view all transactions, verify reported quality, monitor batch statuses across the entire supply chain, and oversee certification approvals.
- AI-Assisted Certification Tool: An AI tool available to the Admin that evaluates harvest details and processing records against agricultural standards or certification requirements, providing insights and recommendations for approving or rejecting certifications.

## Style Guidelines:

- Light color scheme with a clean, trustworthy feel. Primary color (blue-cyan): '#409FBF', representing transparency and freshness. Background color: '#E6F3F8', a very light cool blue-grey for a subtle backdrop. Accent color: '#1F8F6B', a dark, vibrant green analogous to the primary, for emphasis and natural connection.
- Headline font: 'Space Grotesk' (sans-serif) for a modern, tech-inspired, and impactful feel. Body text font: 'Inter' (sans-serif) for excellent readability across data-heavy dashboards and clear form labels.
- Utilize modern, clean, and distinct outline-style icons. Focus on relevant symbols for agriculture (crop, tractor), logistics (truck, warehouse), data (blockchain, QR code, scanner), and specific roles (farmer, administrator badge).
- Employ responsive, modular grid-based layouts for dashboards to efficiently display complex supply chain data. Ensure forms are clear, intuitive, and well-spaced, prioritizing a smooth user experience across desktop and mobile devices for diverse user roles.
- Incorporate subtle, functional animations for feedback on user actions (e.g., successful form submissions), loading states for data retrieval, and smooth transitions between different dashboard views, enhancing user perception of responsiveness.