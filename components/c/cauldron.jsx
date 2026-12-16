import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/jul844j6t.css';
import '../../css/b/buuaasbbc.css';
import '../../css/c/ck69_ob_q.css';
import '../../css/q/qm37iabuv.css';
import '../../css/m/mmvhdrbmm.css';
import '../../css/v/vkyt_9bsg.css';
import '../../css/d/dsyhwebqh.css';
import '../../css/e/ed18xabir.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="jul844j6t wm-shadow"/><path class="buuaasbbc"/><path class="ck69_ob_q"/><path class="qm37iabuv"/><path class="mmvhdrbmm wm-s"/><path class="vkyt_9bsg wm-shine"/><path class="dsyhwebqh"/><path class="ed18xabir wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:cauldron"} {...others} />);
}

export default Component;
