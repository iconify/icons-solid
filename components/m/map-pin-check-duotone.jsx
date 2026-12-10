import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rz697pbve.css';
import '../../css/h/hd9ealbqm.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="rz697pbve"/><path class="hd9ealbqm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:map-pin-check-duotone"} {...others} />);
}

export default Component;
