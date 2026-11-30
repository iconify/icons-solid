import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/m6-jhrbfw.css';
import '../../css/k/kpyudt8cn.css';
import '../../css/u/ue48c3b8u.css';
import '../../css/r/r2l68hm0p.css';
import '../../css/j/j_v5ttqwr.css';
import '../../css/r/rwyw3bb8e.css';
import '../../css/m/mqmcnybfg.css';
import '../../css/o/ou5fa7bzq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="m6-jhrbfw"/><path class="kpyudt8cn"/><path class="ue48c3b8u"/><path class="r2l68hm0p"/><path class="j_v5ttqwr"/><path class="rwyw3bb8e"/><path class="mqmcnybfg"/><path class="ou5fa7bzq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:zodiac-virgo-duotone"} {...others} />);
}

export default Component;
