import ProductCatalogRow from "@/components/ProductCatalog/ProductCatalogRow";


export default function Login() {
  return <ProductCatalogRow
        productNameText="Lore Lopsum hasye"
        productPriceText="98,00€"
        productStockText="120 u"
        productDescriptionText="Lorem ipsum dolor sit amet consectetur. Enim eu cursus sag"
      />



  


  /**
   * <OrderLogRow
        orderIdText="CP-1048"
        orderDateText="12 nov 2026"
        orderTimeText="10:15"
        orderStatusText="Cancelado"
        itemsSummaryText="1 Café con leche, 1 Croissant"
        totalPriceText="5,80 €"
        pickupInfoText="Recogido a las 10:30"
      />
   */

  /*
  <DashboardOrderCard
  orderIdText="CP-1048"
  pickupTimeText="09:30"
  statusText="Pendiente"
  totalPriceText="5,80 €"
  productLines={[
    { productNameText: 'Café con leche', quantityText: 'x1' },
    { productNameText: 'Croissant', quantityText: 'x1' },
  ]}*/
}