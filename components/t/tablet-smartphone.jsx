import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/s9iwply6d.css';
import '../../css/c/ch46k7bdh.css';
import '../../css/f/f58fb7blt.css';
import '../../css/q/q5scw4bxs.css';
import '../../css/x/xrkw41_ng.css';
import '../../css/z/zmq5b_egm.css';
import '../../css/q/qp0ivsf2e.css';
import '../../css/t/th1zmhb4d.css';
import '../../css/w/wik0q7h0m.css';
import '../../css/g/geejexipi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="s9iwply6d wm-k"/><path class="ch46k7bdh wm-k"/><path class="f58fb7blt wm-k"/><path class="q5scw4bxs wm-k"/><path class="wm-shine xrkw41_ng"/><path class="wm-a zmq5b_egm"/><path class="qp0ivsf2e wm-a"/><path class="th1zmhb4d wm-a"/><path class="wik0q7h0m wm-shine"/><path class="geejexipi wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:tablet-smartphone"} {...others} />);
}

export default Component;
