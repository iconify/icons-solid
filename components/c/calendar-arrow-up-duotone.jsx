import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/b-j8ykbbm.css';
import '../../css/o/ophcb1bem.css';
import '../../css/a/a8cyhwbdj.css';
import '../../css/m/mpkq3-3tw.css';
import '../../css/n/nnvm8ce5d.css';
import '../../css/j/j835zw5-z.css';
import '../../css/q/q7kpryb3v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="b-j8ykbbm"/><path class="ophcb1bem"/><path class="a8cyhwbdj"/><path class="mpkq3-3tw"/><path class="nnvm8ce5d"/><path class="j835zw5-z"/><path class="q7kpryb3v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:calendar-arrow-up-duotone"} {...others} />);
}

export default Component;
