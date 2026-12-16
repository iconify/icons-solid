import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/r/rkwei6x1h.css';
import '../../css/r/rsa3-i1gj.css';
import '../../css/w/w8_y7ac3k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="rkwei6x1h"/><path class="rsa3-i1gj wm-k"/><path class="w8_y7ac3k wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:loader-pinwheel-sketch"} {...others} />);
}

export default Component;
