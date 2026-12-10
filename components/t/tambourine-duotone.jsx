import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wj937eomj.css';
import '../../css/v/vpss_obal.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="wj937eomj"/><path class="vpss_obal"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:tambourine-duotone"} {...others} />);
}

export default Component;
