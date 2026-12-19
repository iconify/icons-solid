import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wqffwachj.css';
import '../../css/f/fbct3zp6b.css';
import '../../css/a/ape-wabsd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wqffwachj"/><path class="fbct3zp6b"/><path class="ape-wabsd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:polygon-matic-bold"} {...others} />);
}

export default Component;
