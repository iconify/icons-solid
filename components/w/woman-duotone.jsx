import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/n/n9pwyf81j.css';
import '../../css/d/dio35_bes.css';
import '../../css/v/vc_c3tump.css';
import '../../css/n/nk72yr81a.css';
import '../../css/l/lrqljhbiu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="n9pwyf81j"/><path class="dio35_bes"/></g><path class="vc_c3tump"/><path class="nk72yr81a"/><path class="lrqljhbiu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:woman-duotone"} {...others} />);
}

export default Component;
