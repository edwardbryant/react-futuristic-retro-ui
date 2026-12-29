import { forwardRef } from 'react';
import Icon from './Icon';

const ChevronRightIcon = (props, ref) => (
  <Icon {...props} ref={ref}>
    <path d="M16 13v-2h-2v2h2Zm-2-2V9h-2v2h2Zm0 4v-2h-2v2h2Zm-2-6V7h-2v2h2Zm0 8v-2h-2v2h2ZM10 7V5H8v2h2Zm0 12v-2H8v2h2Z" />
  </Icon>
);

export default /* @__PURE__ */ forwardRef(ChevronRightIcon);
