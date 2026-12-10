import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wq_0ycb4z.css';
import '../../css/u/uo7-fxi1w.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="wq_0ycb4z"/><path class="uo7-fxi1w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:flute-duotone"} {...others} />);
}

export default Component;
