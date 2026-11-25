import React from 'react';
import { SolutionTemplate } from './SolutionTemplate';

export const SportswearSolution = () => {
  return (
    <SolutionTemplate
      title="3D Sportswear Configurator"
      subtitle="Interactive 3D Apparel for E-Commerce"
      description="Empower your customers to design their own team uniforms and custom apparel. Our ultra-fast WebGL engine allows instant color swapping, text placement, and logo uploads directly in the browser."
      demoUrl="https://victorshell-3d.github.io/trikomi-react-demo/sportswear-configurator/index.html"
      features={[
        "Drag & Drop Logo & Text Placement",
        "Instant Color Swapping across fabric panels",
        "Custom Fabric Material Library (Cotton, Mesh, Silk)",
        "PDF Order Form Export with exact coordinates",
        "Seamless integration with Shopify & WooCommerce"
      ]}
      price="$199"
    />
  );
};
