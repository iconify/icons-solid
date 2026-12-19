import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o7fh57bci.css';
import '../../css/e/ev7j-rblu.css';
import '../../css/r/rrkpdgbzw.css';
import '../../css/h/hl1n36bby.css';
import '../../css/w/wccg1rdkc.css';
import '../../css/l/l5y0_719l.css';
import '../../css/p/pwfoexw7l.css';
import '../../css/j/j0giqcc7g.css';
import '../../css/c/cl3bgxbaw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="o7fh57bci"/><path class="ev7j-rblu"/><path class="rrkpdgbzw"/><path class="hl1n36bby"/><path class="wccg1rdkc"/><path class="l5y0_719l"/><path class="pwfoexw7l"/><path class="j0giqcc7g"/><path class="cl3bgxbaw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-circle-outline"} {...others} />);
}

export default Component;
