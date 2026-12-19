import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h_tmrxbkw.css';
import '../../css/f/fjsxolbjs.css';
import '../../css/n/n49tz-bpu.css';
import '../../css/y/ylw0nob7l.css';
import '../../css/y/y-etzefkh.css';
import '../../css/e/eunvl0gnt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="h_tmrxbkw"/><path class="fjsxolbjs"/><path class="n49tz-bpu"/><path class="ylw0nob7l"/><path class="y-etzefkh"/><path class="eunvl0gnt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gemini-2-outline"} {...others} />);
}

export default Component;
