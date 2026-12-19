import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/muh2glplc.css';
import '../../css/s/sg52v7nez.css';
import '../../css/c/cl9a4ewns.css';
import '../../css/p/pi4pvc2kr.css';
import '../../css/h/h142cv_cl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="muh2glplc"/><path class="sg52v7nez"/><path class="cl9a4ewns"/><path class="pi4pvc2kr"/><path class="h142cv_cl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:calendar-circle-outline"} {...others} />);
}

export default Component;
