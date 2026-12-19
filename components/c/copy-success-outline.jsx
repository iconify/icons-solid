import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t97oh4bxt.css';
import '../../css/f/fpgmxss-z.css';
import '../../css/e/ein1nhbhj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="t97oh4bxt"/><path class="fpgmxss-z"/><path class="ein1nhbhj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:copy-success-outline"} {...others} />);
}

export default Component;
