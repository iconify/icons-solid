import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xgbvwnb5q.css';
import '../../css/r/rqghf-ckh.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="xgbvwnb5q"/><path class="rqghf-ckh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:trash-arrow-counter-clockwise-duotone"} {...others} />);
}

export default Component;
