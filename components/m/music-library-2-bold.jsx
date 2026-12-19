import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g9crybujb.css';
import '../../css/h/h-xr8esyh.css';
import '../../css/u/uqx1zf7pa.css';
import '../../css/y/ye0_joa8j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="g9crybujb"/><path class="h-xr8esyh"/><path class="uqx1zf7pa"/><path class="ye0_joa8j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-library-2-bold"} {...others} />);
}

export default Component;
