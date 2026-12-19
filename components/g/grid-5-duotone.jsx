import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/l2pi3maeh.css';
import '../../css/c/chm_0_mrt.css';
import '../../css/z/zqgfxxbqn.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/c/cy4xuqblu.css';
import '../../css/i/i3ud1achc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="l2pi3maeh"/><path class="chm_0_mrt"/><path class="zqgfxxbqn"/></g><path class="g7faa2bnd"/><path class="cy4xuqblu"/><path class="i3ud1achc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-5-duotone"} {...others} />);
}

export default Component;
