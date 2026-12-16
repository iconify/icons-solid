import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/i/i-pns0bnm.css';
import '../../css/z/zlke4bbod.css';
import '../../css/e/eaipqjtzd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="i-pns0bnm"/><path class="wm-k zlke4bbod"/><path class="eaipqjtzd wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:file-badge-sketch"} {...others} />);
}

export default Component;
