import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/j/jerwjrbqf.css';
import '../../css/j/jnfc2_c2j.css';
import '../../css/m/m3zvokbdv.css';
import '../../css/u/urivctbmj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="jerwjrbqf"/><path class="jnfc2_c2j"/></g><path class="m3zvokbdv"/><path class="urivctbmj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:archive-tick-duotone"} {...others} />);
}

export default Component;
