export const WithPromotedLabel = (Rescomponent) => {
  return () => {
    return (
      <>
        <label>New</label>
        <Rescomponent/>
      </>
    )
  }
}