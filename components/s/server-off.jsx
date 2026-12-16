import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/m/m3zoi6b-m.css';
import '../../css/i/ihzvffbsm.css';
import '../../css/k/k-exe9sux.css';
import '../../css/o/o1iyaqbsw.css';
import '../../css/t/tdi1wmbux.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="m3zoi6b-m"/><path class="ihzvffbsm wm-shine"/><path class="k-exe9sux wm-k"/><path class="o1iyaqbsw wm-a"/><path class="tdi1wmbux wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:server-off"} {...others} />);
}

export default Component;
