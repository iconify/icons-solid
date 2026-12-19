import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dyrasubcb.css';
import '../../css/t/t1ecn768u.css';
import '../../css/e/e-8nz2y_v.css';
import '../../css/m/m8uxe1-oq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="dyrasubcb"/><path class="t1ecn768u"/><path class="e-8nz2y_v"/><path class="m8uxe1-oq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:category-bold"} {...others} />);
}

export default Component;
