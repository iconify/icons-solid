import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z6l425bto.css';
import '../../css/j/j4chd6zrg.css';
import '../../css/p/p2-3a0fmk.css';
import '../../css/i/i8m5rhb5x.css';
import '../../css/c/ce3vf2b8p.css';
import '../../css/w/wfr39oswe.css';
import '../../css/t/tuf93lp9k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z6l425bto"/><path class="j4chd6zrg"/><path class="p2-3a0fmk"/><path class="i8m5rhb5x"/><path class="ce3vf2b8p"/><path class="wfr39oswe"/><path class="tuf93lp9k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-add-broken"} {...others} />);
}

export default Component;
