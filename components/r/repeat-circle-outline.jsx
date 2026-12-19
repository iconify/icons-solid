import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nc85dyfkh.css';
import '../../css/w/ws6kev9wf.css';
import '../../css/j/jb_w4wb5x.css';
import '../../css/j/jw2zf2bfy.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="nc85dyfkh"/><path class="ws6kev9wf"/><path class="jb_w4wb5x"/><path class="jw2zf2bfy"/><path class="muh2glplc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:repeat-circle-outline"} {...others} />);
}

export default Component;
