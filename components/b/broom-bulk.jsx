import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k-dhz1bix.css';
import '../../css/j/jhcsv4boj.css';
import '../../css/x/xex3wybqh.css';
import '../../css/b/bto1xfb7q.css';
import '../../css/t/txy83dbxs.css';
import '../../css/e/e828u43bj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="k-dhz1bix"/><path class="jhcsv4boj"/><path class="xex3wybqh"/><path class="bto1xfb7q"/><path class="txy83dbxs"/><path class="e828u43bj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:broom-bulk"} {...others} />);
}

export default Component;
