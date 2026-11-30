import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/ti6wvubrh.css';
import '../../css/g/g1e2jzb7m.css';
import '../../css/d/dea428bxu.css';
import '../../css/v/vxx-__d8j.css';
import '../../css/y/y8m2fyrdd.css';
import '../../css/l/lgkgkgt3w.css';
import '../../css/c/cbgvxvexr.css';
import '../../css/d/djan6pbam.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ti6wvubrh"/><path class="g1e2jzb7m"/><path class="dea428bxu"/><path class="vxx-__d8j"/><path class="y8m2fyrdd"/><path class="lgkgkgt3w"/><path class="cbgvxvexr"/><path class="djan6pbam"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wifi-zero-duotone"} {...others} />);
}

export default Component;
