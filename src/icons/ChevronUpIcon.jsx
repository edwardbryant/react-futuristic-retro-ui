import { forwardRef } from 'react';
import Icon from './Icon';

const ChevronUpIcon = (props, ref) => (
  <Icon {...props} ref={ref}>
    <path d="M13 8h-2v2h2V8Zm-2 2H9v2h2v-2Zm4 0h-2v2h2v-2Zm-6 2H7v2h2v-2Zm8 0h-2v2h2v-2ZM7 14H5v2h2v-2Zm12 0h-2v2h2v-2Z"/>
  </Icon>
);

export default /* @__PURE__ */ forwardRef(ChevronUpIcon);
