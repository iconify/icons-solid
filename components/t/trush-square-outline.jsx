import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ew6244cld.css';
import '../../css/a/amnpr4b2g.css';
import '../../css/f/fcmwfacwh.css';
import '../../css/c/cgyg66cbb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ew6244cld"/><path class="amnpr4b2g"/><path class="fcmwfacwh"/><path class="cgyg66cbb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:trush-square-outline"} {...others} />);
}

export default Component;
