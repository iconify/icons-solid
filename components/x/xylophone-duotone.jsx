import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t_k6d8bmo.css';
import '../../css/n/nninr_boc.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="t_k6d8bmo"/><path class="nninr_boc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:xylophone-duotone"} {...others} />);
}

export default Component;
