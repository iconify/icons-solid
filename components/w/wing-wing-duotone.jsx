import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/ummrpi3_i.css';
import '../../css/g/g13khiwoj.css';
import '../../css/v/vozcesjlh.css';
import '../../css/o/otdlpacqf.css';
import '../../css/s/sfpbihbar.css';
import '../../css/p/phqqslbwn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ummrpi3_i"/><path class="g13khiwoj"/><path class="vozcesjlh"/></g><path class="otdlpacqf"/><path class="sfpbihbar"/><path class="phqqslbwn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wing-wing-duotone"} {...others} />);
}

export default Component;
