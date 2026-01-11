import { memo } from 'react'
import { SContainer } from './styles';
import { Product } from '../../components';
import { MOCKED_PRODUCT } from './constants';

const ProductPageImpl = () => {
  return (
    <SContainer>
      <Product product={MOCKED_PRODUCT} />
    </SContainer>
  )
};

export const ProductPage = memo(ProductPageImpl);
