import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tjto7-buv.css';
import '../../css/m/mxxtw3bpm.css';
import '../../css/t/t-uhgm0gb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="tjto7-buv"/><path class="mxxtw3bpm"/><path class="t-uhgm0gb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lamp-slash-bold"} {...others} />);
}

export default Component;
