import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/v/vk3qa9i6h.css';
import '../../css/f/fjf_y8b5s.css';
import '../../css/o/omlx0gblk.css';
import '../../css/r/rv4mr9bjn.css';
import '../../css/a/avu1xsbjv.css';
import '../../css/d/d_jst5muv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="vk3qa9i6h wm-k"/><path class="fjf_y8b5s wm-a"/><path class="omlx0gblk wm-shadow"/><path class="rv4mr9bjn wm-k"/><path class="avu1xsbjv wm-k"/><path class="d_jst5muv wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:snail-engrave"} {...others} />);
}

export default Component;
