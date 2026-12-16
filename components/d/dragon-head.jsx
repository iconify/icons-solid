import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/te69qxb4v.css';
import '../../css/d/dtzlghbsl.css';
import '../../css/j/j39or-beh.css';
import '../../css/k/kz-xvbcri.css';
import '../../css/i/ivtgb5bjh.css';
import '../../css/j/j9p1e2rml.css';
import '../../css/j/j1y1d_3ir.css';
import '../../css/p/pglyj-tib.css';
import '../../css/i/ipidu15ut.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="te69qxb4v wm-a"/><path class="dtzlghbsl wm-k"/><path class="j39or-beh wm-a"/><path class="kz-xvbcri wm-a"/><path class="ivtgb5bjh wm-a"/><path class="j9p1e2rml wm-a"/><path class="j1y1d_3ir wm-a"/><path class="pglyj-tib wm-a"/><path class="ipidu15ut wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:dragon-head"} {...others} />);
}

export default Component;
