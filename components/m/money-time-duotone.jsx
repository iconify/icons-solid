import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/c_l3zftln.css';
import '../../css/y/y9uy88brp.css';
import '../../css/y/yamg4jbks.css';
import '../../css/u/u4_561ami.css';
import '../../css/r/r1-8bkbjn.css';
import '../../css/w/wxxwbnbty.css';
import '../../css/d/dcjuubbvz.css';
import '../../css/j/j_548fbaf.css';
import '../../css/w/w3hdedbvu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="c_l3zftln"/><path class="y9uy88brp"/><path class="yamg4jbks"/><path class="u4_561ami"/></g><path class="r1-8bkbjn"/><path class="wxxwbnbty"/><path class="dcjuubbvz"/><path class="j_548fbaf"/><path class="w3hdedbvu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-time-duotone"} {...others} />);
}

export default Component;
