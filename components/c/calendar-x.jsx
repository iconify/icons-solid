import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qol_ifbcr.css';
import '../../css/y/ysi6d-b5t.css';
import '../../css/j/jjxkncb2m.css';
import '../../css/m/mets16ziu.css';
import '../../css/u/uuatnzb2k.css';
import '../../css/m/mt4nylohm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="qol_ifbcr"/><path class="ysi6d-b5t"/><path class="jjxkncb2m"/><path class="mets16ziu"/><path class="uuatnzb2k"/><path class="mt4nylohm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:calendar-x"} {...others} />);
}

export default Component;
