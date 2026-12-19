import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xr_lvpbrk.css';
import '../../css/c/c3j4hubmz.css';
import '../../css/h/h1-jxwt6l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xr_lvpbrk"/><path class="c3j4hubmz"/><path class="h1-jxwt6l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:medal-star-bold"} {...others} />);
}

export default Component;
