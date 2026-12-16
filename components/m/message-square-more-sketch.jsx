import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/s/sst8eybyh.css';
import '../../css/y/y36au9biz.css';
import '../../css/r/re1_3vb8n.css';
import '../../css/n/ntlk_kfse.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="sst8eybyh"/><path class="wm-k y36au9biz"/><path class="re1_3vb8n wm-k"/><path class="ntlk_kfse wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:message-square-more-sketch"} {...others} />);
}

export default Component;
