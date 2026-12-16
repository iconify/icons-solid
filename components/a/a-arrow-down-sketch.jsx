import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/l/l9wglxbrj.css';
import '../../css/w/wpaxp6bbz.css';
import '../../css/n/ni-hqhbri.css';
import '../../css/s/sk66j2qsw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="l9wglxbrj wm-k"/><path class="wm-a wpaxp6bbz"/><path class="ni-hqhbri wm-k"/><path class="sk66j2qsw wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:a-arrow-down-sketch"} {...others} />);
}

export default Component;
