import { forwardRef } from 'react';
import Icon from './Icon';

const AddIcon = (props, ref) => (
  <Icon {...props} ref={ref}>
    <path d="M13 11h7v2h-7v7h-2v-7H4v-2h7V4h2v7Z"/>
  </Icon>
);

export default /* @__PURE__ */ forwardRef(AddIcon);
