import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/k50witevk.css';
import '../../css/q/q9_m3jb2i.css';
import '../../css/q/q7_3gel7a.css';
import '../../css/b/boxwgqbzm.css';
import '../../css/e/epv-2hzxn.css';
import '../../css/p/pnc8bh2ba.css';
import '../../css/i/i7dya55gc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="k50witevk"/><path class="q9_m3jb2i"/><path class="q7_3gel7a"/></g><path class="boxwgqbzm"/><path class="epv-2hzxn"/><path class="pnc8bh2ba"/><path class="i7dya55gc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:battery-charging-duotone"} {...others} />);
}

export default Component;
