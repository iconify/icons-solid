import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/exwrc0-ch.css';
import '../../css/j/jw4gtow7h.css';
import '../../css/l/lrwt5ab0h.css';
import '../../css/b/b9oy_hi4b.css';
import '../../css/f/f_xebtb-o.css';
import '../../css/d/dn_ejj0qk.css';
import '../../css/y/yt270-ppo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="exwrc0-ch"><path class="jw4gtow7h wm-shadow"/><path class="lrwt5ab0h wm-shadow"/><path class="b9oy_hi4b wm-shadow"/><path class="f_xebtb-o wm-k"/><path class="dn_ejj0qk wm-s"/><path class="wm-s yt270-ppo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:volume-off"} {...others} />);
}

export default Component;
