import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/t78rt9qrx.css';
import '../../css/h/hokat06kh.css';
import '../../css/x/xh_aj06ll.css';
import '../../css/g/gehs2bb_i.css';
import '../../css/a/anhz9cbht.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="t78rt9qrx"/><path class="hokat06kh wm-k"/><path class="wm-a xh_aj06ll"/><path class="gehs2bb_i wm-k"/><path class="anhz9cbht wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:messages-square-sketch"} {...others} />);
}

export default Component;
