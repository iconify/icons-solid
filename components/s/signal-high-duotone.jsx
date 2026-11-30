import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/j9w9q2blq.css';
import '../../css/u/u0z6rhb0m.css';
import '../../css/y/yra0qebfp.css';
import '../../css/t/tvn7hib1s.css';
import '../../css/n/njaifm3ty.css';
import '../../css/l/l_eb4_dpd.css';
import '../../css/g/gb8mhfbtv.css';
import '../../css/s/szudzk31g.css';
import '../../css/r/r41hcqb4w.css';
import '../../css/g/gd6b29wnq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="j9w9q2blq"/><path class="u0z6rhb0m"/><path class="yra0qebfp"/><path class="tvn7hib1s"/><path class="njaifm3ty"/><path class="l_eb4_dpd"/><path class="gb8mhfbtv"/><path class="szudzk31g"/><path class="r41hcqb4w"/><path class="gd6b29wnq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:signal-high-duotone"} {...others} />);
}

export default Component;
