import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e1fgo1b4y.css';
import '../../css/w/we0v54amc.css';
import '../../css/d/djhxreb6k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="e1fgo1b4y"/><path class="we0v54amc"/><path class="djhxreb6k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:eos-eos-bold"} {...others} />);
}

export default Component;
