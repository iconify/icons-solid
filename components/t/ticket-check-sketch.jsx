import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/n/nr63slb4c.css';
import '../../css/l/lmrjkfuqd.css';
import '../../css/i/inzi8q0uu.css';
import '../../css/z/zk-kbvbkd.css';
import '../../css/n/nba869hdl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="nr63slb4c"/><path class="lmrjkfuqd wm-k"/><path class="inzi8q0uu wm-s"/><path class="wm-k zk-kbvbkd"/><path class="nba869hdl wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:ticket-check-sketch"} {...others} />);
}

export default Component;
