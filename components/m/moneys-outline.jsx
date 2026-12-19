import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zhy3b2e-n.css';
import '../../css/y/yt8wlwbdo.css';
import '../../css/s/sj710-0gh.css';
import '../../css/o/o8wh2pbfa.css';
import '../../css/o/ofw6u82zm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zhy3b2e-n"/><path class="yt8wlwbdo"/><path class="sj710-0gh"/><path class="o8wh2pbfa"/><path class="ofw6u82zm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:moneys-outline"} {...others} />);
}

export default Component;
