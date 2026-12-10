import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d-s4n_qqc.css';
import '../../css/i/ip2dok6uz.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="d-s4n_qqc"/><path class="ip2dok6uz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:hourglass-slash-duotone"} {...others} />);
}

export default Component;
