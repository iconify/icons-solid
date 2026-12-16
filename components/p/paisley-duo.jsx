import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pwkvubzfy.css';
import '../../css/m/mzmzn8bwm.css';
import '../../css/y/yklzv5ban.css';
import '../../css/v/vam2awb9q.css';
import '../../css/n/nar_tc8za.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pwkvubzfy wm-k"/><path class="mzmzn8bwm wm-k"/><path class="wm-k yklzv5ban"/><path class="vam2awb9q wm-a"/><circle class="nar_tc8za wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:paisley-duo"} {...others} />);
}

export default Component;
