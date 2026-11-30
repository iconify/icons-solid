import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rmj_2isdp.css';
import '../../css/k/k33g-6rkq.css';
import '../../css/m/mblvaj8fp.css';
import '../../css/o/oz62puhki.css';
import '../../css/y/yexjaeb9c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rmj_2isdp"/><path class="k33g-6rkq"/><path class="mblvaj8fp"/><path class="oz62puhki"/><path class="rmj_2isdp"/><path class="yexjaeb9c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pocket-knife-duotone"} {...others} />);
}

export default Component;
