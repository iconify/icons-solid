import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/k/k96-hormc.css';
import '../../css/u/ufssdnb4k.css';
import '../../css/y/yg6srfb8r.css';
import '../../css/z/z6s-x5nyb.css';
import '../../css/v/v3d_e9oco.css';
import '../../css/a/a1r07imel.css';
import '../../css/l/l2_sphmqe.css';
import '../../css/a/ack_63bhq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="k96-hormc"/><path class="ufssdnb4k"/><path class="wm-shine yg6srfb8r"/><path class="wm-k z6s-x5nyb"/><path class="v3d_e9oco wm-a"/><path class="a1r07imel"/><path class="l2_sphmqe"/><path class="ack_63bhq wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:message-circle-reply"} {...others} />);
}

export default Component;
