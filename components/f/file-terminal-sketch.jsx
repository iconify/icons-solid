import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/jj__u6b0y.css';
import '../../css/y/ybiv_zbbr.css';
import '../../css/s/s41078bvt.css';
import '../../css/h/hfq5-4bcc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="jj__u6b0y"/><path class="wm-a ybiv_zbbr"/><path class="s41078bvt wm-k"/><path class="hfq5-4bcc wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:file-terminal-sketch"} {...others} />);
}

export default Component;
