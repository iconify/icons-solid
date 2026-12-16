import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/b/bd0hqhbht.css';
import '../../css/c/chmpg6qsk.css';
import '../../css/y/yy6dr2b9g.css';
import '../../css/n/nh27yvbeu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="bd0hqhbht wm-k"/><path class="chmpg6qsk wm-shadow"/><path class="wm-k yy6dr2b9g"/><path class="nh27yvbeu wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:elephant-engrave"} {...others} />);
}

export default Component;
