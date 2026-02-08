import PropTypes from "prop-types";
import { Helmet } from "react-helmet-async";

export default function Metatitle({subtitle}) {
  return (
    <Helmet>
      <title>
        {
          subtitle 
          ? `${subtitle} - Art•Mex Imports Corp ERP` 
          : 'Art•Mex Imports Corp ERP'
        }</title>
    </Helmet>
  )
}

Metatitle.propTypes = {
  subtitle: PropTypes.string.isRequired,
}
