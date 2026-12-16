import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/m/mxm2ngb_h.css';
import '../../css/d/djhfxewpz.css';
import '../../css/a/aabxhwbsn.css';
import '../../css/z/zih6x7bfa.css';
import '../../css/p/pe7disurl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="mxm2ngb_h wm-shadow"/><path class="djhfxewpz"/><path class="aabxhwbsn"/><path class="zih6x7bfa"/><path class="pe7disurl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:ham"} {...others} />);
}

export default Component;
