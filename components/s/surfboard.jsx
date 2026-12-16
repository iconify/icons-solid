import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/r/rkeae_vxm.css';
import '../../css/k/knh1k_bjr.css';
import '../../css/s/s0hm0nbmn.css';
import '../../css/t/tg0iqiwma.css';
import '../../css/v/vhyvv_b6f.css';
import '../../css/h/h94h35beh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="rkeae_vxm wm-shadow"/><path class="knh1k_bjr"/><path class="s0hm0nbmn"/><path class="tg0iqiwma"/><path class="vhyvv_b6f"/><path class="h94h35beh wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:surfboard"} {...others} />);
}

export default Component;
