import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/u/uu17dac9b.css';
import '../../css/i/i9zqf6t1m.css';
import '../../css/p/piax71_iw.css';
import '../../css/c/cv4v4kbtp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="uu17dac9b"/><path class="i9zqf6t1m"/><path class="piax71_iw"/><path class="cv4v4kbtp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:archive-book-twotone"} {...others} />);
}

export default Component;
