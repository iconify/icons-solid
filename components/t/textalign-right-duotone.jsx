import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/lve9hubbw.css';
import '../../css/l/lajzl5bbl.css';
import '../../css/p/p5yhjj79m.css';
import '../../css/a/aorf3qbcf.css';
import '../../css/a/ai66_pb8h.css';
import '../../css/p/prmv_5wpz.css';
import '../../css/s/s6snqwbmn.css';
import '../../css/y/yp8h99bmw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="lve9hubbw"/><path class="lajzl5bbl"/><path class="p5yhjj79m"/><path class="aorf3qbcf"/></g><path class="ai66_pb8h"/><path class="prmv_5wpz"/><path class="s6snqwbmn"/><path class="yp8h99bmw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:textalign-right-duotone"} {...others} />);
}

export default Component;
