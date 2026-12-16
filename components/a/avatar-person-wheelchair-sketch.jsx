import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/x/xig3m9bzl.css';
import '../../css/f/fwjp_n09i.css';
import '../../css/b/bixfa82fm.css';
import '../../css/k/ks-yy1w3q.css';
import '../../css/m/mssnbvb7i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="wm-k xig3m9bzl"/><path class="fwjp_n09i wm-k"/><path class="bixfa82fm wm-k"/><path class="ks-yy1w3q wm-k"/><path class="mssnbvb7i wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:avatar-person-wheelchair-sketch"} {...others} />);
}

export default Component;
