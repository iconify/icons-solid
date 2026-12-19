import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/sn-vsbczf.css';
import '../../css/p/puzc15bxu.css';
import '../../css/v/vh_i78bsr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="sn-vsbczf"/><path class="puzc15bxu"/><path class="vh_i78bsr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-trend-up-outline"} {...others} />);
}

export default Component;
