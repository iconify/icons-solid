import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a8cyhwbdj.css';
import '../../css/p/poh30abwb.css';
import '../../css/o/o53ipqneu.css';
import '../../css/j/j835zw5-z.css';
import '../../css/q/q7kpryb3v.css';
import '../../css/r/ruc1xpbgf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="a8cyhwbdj"/><path class="poh30abwb"/><path class="o53ipqneu"/><path class="j835zw5-z"/><path class="q7kpryb3v"/><path class="ruc1xpbgf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:calendar-search"} {...others} />);
}

export default Component;
