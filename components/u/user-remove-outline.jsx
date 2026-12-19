import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nc72ohbfs.css';
import '../../css/i/ihxf82bnh.css';
import '../../css/w/wzmz2sbfm.css';
import '../../css/k/kwnwyjbrn.css';
import '../../css/a/aplcy-bhi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="nc72ohbfs"/><path class="ihxf82bnh"/><path class="wzmz2sbfm"/><path class="kwnwyjbrn"/><path class="aplcy-bhi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-remove-outline"} {...others} />);
}

export default Component;
