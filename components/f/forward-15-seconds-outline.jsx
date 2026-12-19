import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f6exyg_km.css';
import '../../css/s/sfgq-giep.css';
import '../../css/y/y7moimbnv.css';
import '../../css/f/fy-c92bug.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="f6exyg_km"/><path class="sfgq-giep"/><path class="y7moimbnv"/><path class="fy-c92bug"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forward-15-seconds-outline"} {...others} />);
}

export default Component;
