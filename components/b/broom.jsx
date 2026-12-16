import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h0yeiqb_q.css';
import '../../css/f/fg2p6b2en.css';
import '../../css/d/dvb13g43k.css';
import '../../css/p/p-lp--0zq.css';
import '../../css/q/qxxyk3bfm.css';
import '../../css/u/u56whyb0j.css';
import '../../css/f/f4e4v8baj.css';
import '../../css/z/z04zcgmjv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h0yeiqb_q"><path class="fg2p6b2en wm-shadow"/><path class="dvb13g43k wm-shadow"/><path class="p-lp--0zq wm-k"/><path class="qxxyk3bfm wm-k"/><path class="u56whyb0j wm-k"/><path class="f4e4v8baj wm-k"/><path class="wm-k z04zcgmjv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:broom"} {...others} />);
}

export default Component;
