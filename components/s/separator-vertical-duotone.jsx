import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t29xu2b_r.css';
import '../../css/t/t0w0ppm1t.css';
import '../../css/z/z34qhtiur.css';
import '../../css/h/h2-2dgnfu.css';
import '../../css/h/ht3fy73gj.css';
import '../../css/b/bp9c07rvs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="t29xu2b_r"/><path class="t0w0ppm1t"/><path class="z34qhtiur"/><path class="h2-2dgnfu"/><path class="ht3fy73gj"/><path class="bp9c07rvs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:separator-vertical-duotone"} {...others} />);
}

export default Component;
