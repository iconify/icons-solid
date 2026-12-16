import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/tphtribzx.css';
import '../../css/a/am9rhiblc.css';
import '../../css/d/dnv_lbmxg.css';
import '../../css/o/ob6pd_r6t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="tphtribzx"/><path class="am9rhiblc wm-a"/><path class="dnv_lbmxg wm-k"/><path class="ob6pd_r6t wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:folder-kanban-sketch"} {...others} />);
}

export default Component;
