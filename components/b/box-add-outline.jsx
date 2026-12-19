import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/fhgmncblg.css';
import '../../css/m/mfax5gy-e.css';
import '../../css/j/jib_zubvr.css';
import '../../css/x/x3d8p9fpz.css';
import '../../css/g/gq3-2nb4o.css';
import '../../css/s/sytrf0p5b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="fhgmncblg"/><path class="mfax5gy-e"/><path class="jib_zubvr"/><path class="x3d8p9fpz"/><path class="gq3-2nb4o"/><path class="sytrf0p5b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-add-outline"} {...others} />);
}

export default Component;
