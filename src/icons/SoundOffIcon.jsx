import { forwardRef } from 'react';
import Icon from './Icon';

const SoundOffIcon = (props, ref) => (
  <Icon {...props} ref={ref}>
    <path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm-2-8H5v4h2v2H3V8h4v2Zm10 5h-2v-2h2v-2h-2v-2h2v2h2v2h-2v2Zm4 0h-2v-2h2v2Zm0-4h-2v-2h2v2ZM9 8H7V6h2v2Z"/>
  </Icon>
);

export default /* @__PURE__ */ forwardRef(SoundOffIcon);
