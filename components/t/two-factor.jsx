import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kzougbc2l.css';
import '../../css/z/zl0oazbxm.css';
import '../../css/a/ar4uzraji.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kzougbc2l"/><path class="zl0oazbxm"/><path class="ar4uzraji"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:two-factor"} {...others} />);
}

export default Component;
