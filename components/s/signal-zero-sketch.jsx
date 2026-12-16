import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/izjeyxbcz.css';
import '../../css/w/w0uc69bon.css';
import '../../css/p/p4y9m-_vh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="izjeyxbcz wm-k"/><path class="w0uc69bon wm-k"/><path class="p4y9m-_vh wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:signal-zero-sketch"} {...others} />);
}

export default Component;
