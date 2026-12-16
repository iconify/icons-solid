import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/k3xjdfn8l.css';
import '../../css/f/f7vfrgbou.css';
import '../../css/t/t6pzwzmxb.css';
import '../../css/k/ki45ahbcd.css';
import '../../css/l/lmt0_ab0m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="k3xjdfn8l wm-k"/><path class="f7vfrgbou wm-a"/><path class="t6pzwzmxb wm-k"/><path class="ki45ahbcd wm-a"/><path class="lmt0_ab0m wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:monitor-speaker-sketch"} {...others} />);
}

export default Component;
