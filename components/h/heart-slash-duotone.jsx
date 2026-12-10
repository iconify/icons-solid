import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s7ec08buy.css';
import '../../css/d/d_cj8eb9c.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="s7ec08buy"/><path class="d_cj8eb9c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:heart-slash-duotone"} {...others} />);
}

export default Component;
