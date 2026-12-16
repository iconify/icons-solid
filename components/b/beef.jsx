import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/exwrc0-ch.css';
import '../../css/s/s-btt3b4s.css';
import '../../css/p/p5bhyvbpm.css';
import '../../css/j/j0qkzfbhj.css';
import '../../css/f/f1nvehb1b.css';
import '../../css/a/acw6w8bsv.css';
import '../../css/x/xl44jfxlb.css';
import '../../css/s/sdsn7isfh.css';
import '../../css/k/km8h2p4_d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="exwrc0-ch"><path class="s-btt3b4s wm-shadow"/><path class="p5bhyvbpm wm-shadow"/><path class="j0qkzfbhj wm-shadow"/><path class="f1nvehb1b wm-k"/><path class="acw6w8bsv wm-k"/><path class="wm-k xl44jfxlb"/><path class="sdsn7isfh wm-k"/><path class="km8h2p4_d wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:beef"} {...others} />);
}

export default Component;
