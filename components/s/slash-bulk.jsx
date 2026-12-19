import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/y59ksttar.css';
import '../../css/q/qh4uvgxuy.css';
import '../../css/e/e4huvq9ck.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="y59ksttar"/><path class="qh4uvgxuy"/><path class="e4huvq9ck"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slash-bulk"} {...others} />);
}

export default Component;
