import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ip8tpwb7l.css';
import '../../css/f/fmq46mbnc.css';
import '../../css/x/x5-9j-ajh.css';
import '../../css/x/x2nefybux.css';
import '../../css/u/uiyegfbdk.css';
import '../../css/q/qh_f18bdq.css';
import '../../css/l/lol0kbakm.css';
import '../../css/f/fgas_rwfy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ip8tpwb7l"/><path class="fmq46mbnc"/><path class="x5-9j-ajh"/><path class="x2nefybux"/><path class="uiyegfbdk"/><path class="qh_f18bdq"/><path class="lol0kbakm"/><path class="fgas_rwfy"/><path class="ip8tpwb7l"/><path class="fmq46mbnc"/><path class="x5-9j-ajh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:timeline-duotone"} {...others} />);
}

export default Component;
