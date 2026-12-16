import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/h/husfncb-r.css';
import '../../css/a/anvpnzbjx.css';
import '../../css/z/zpxju1l1l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="husfncb-r"/><path class="anvpnzbjx wm-shadow"/><path class="zpxju1l1l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:signal-zero-engrave"} {...others} />);
}

export default Component;
