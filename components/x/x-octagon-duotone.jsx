import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mh-86lbba.css';
import '../../css/x/x1uv6yb8z.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="mh-86lbba"/><path class="x1uv6yb8z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:x-octagon-duotone"} {...others} />);
}

export default Component;
