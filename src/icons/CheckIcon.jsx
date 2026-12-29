import { forwardRef } from 'react';
import Icon from './Icon';

const CheckIcon = (props, ref) => (
  <Icon {...props} ref={ref}>
    <path d="M10 18H8v-2h2v2Zm-2-2H6v-2h2v2Zm4-2v2h-2v-2h2Zm-6 0H4v-2h2v2Zm8 0h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2V8h2v2Zm2-2h-2V6h2v2Z"/>
  </Icon>
);

export default /* @__PURE__ */ forwardRef(CheckIcon);
