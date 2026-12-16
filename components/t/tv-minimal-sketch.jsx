import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/i_ckwjjpd.css';
import '../../css/r/r2a14bb_k.css';
import '../../css/b/bzdzmhb8n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="i_ckwjjpd wm-a"/><path class="r2a14bb_k wm-k"/><path class="bzdzmhb8n wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:tv-minimal-sketch"} {...others} />);
}

export default Component;
