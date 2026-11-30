import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g09r838-q.css';
import '../../css/d/dae-iqbwf.css';
import '../../css/w/w57m1rbdq.css';
import '../../css/w/waj3xvbex.css';
import '../../css/n/nrqokgbed.css';
import '../../css/m/mbp_w6jfq.css';
import '../../css/p/psuc6porc.css';
import '../../css/l/lovzk-b0h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="g09r838-q"/><path class="dae-iqbwf"/><path class="w57m1rbdq"/><path class="waj3xvbex"/><path class="nrqokgbed"/><path class="mbp_w6jfq"/><path class="psuc6porc"/><path class="lovzk-b0h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:haze"} {...others} />);
}

export default Component;
