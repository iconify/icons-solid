import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/deyy2rbnw.css';
import '../../css/m/m8j97wbqc.css';
import '../../css/z/z7p4x7h9s.css';
import '../../css/e/esxpozbqc.css';
import '../../css/z/zkt1d1gfk.css';
import '../../css/f/ffjmppbay.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="deyy2rbnw"/><path class="m8j97wbqc wm-shine"/><path class="wm-k z7p4x7h9s"/><path class="esxpozbqc wm-a"/><path class="wm-s zkt1d1gfk"/><path class="ffjmppbay wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:pichkari"} {...others} />);
}

export default Component;
