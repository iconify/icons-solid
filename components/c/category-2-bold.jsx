import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t1ecn768u.css';
import '../../css/m/m8uxe1-oq.css';
import '../../css/x/xh_lddbwa.css';
import '../../css/o/oz2obk8pz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="t1ecn768u"/><path class="m8uxe1-oq"/><path class="xh_lddbwa"/><path class="oz2obk8pz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:category-2-bold"} {...others} />);
}

export default Component;
