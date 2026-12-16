import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l5eak3k2p.css';
import '../../css/y/ybw9-9bhj.css';
import '../../css/f/faefxtb6d.css';
import '../../css/u/u9eet0izh.css';
import '../../css/b/bcgf-s0fu.css';
import '../../css/m/mb5vp-b_d.css';
import '../../css/p/p1o24i2og.css';
import '../../css/n/nrkh1bbjc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="l5eak3k2p"><path class="wm-shadow ybw9-9bhj"/><path class="faefxtb6d wm-shadow"/><path class="u9eet0izh wm-shadow"/><path class="bcgf-s0fu wm-k"/><path class="mb5vp-b_d wm-k"/><path class="p1o24i2og wm-k"/><path class="nrkh1bbjc wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:watermelon"} {...others} />);
}

export default Component;
