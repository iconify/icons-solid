import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xbqeozfwf.css';
import '../../css/c/c_7e1653y.css';
import '../../css/m/m9c6yab2q.css';
import '../../css/m/mfr_vgb3m.css';
import '../../css/t/tlifknbtr.css';
import '../../css/i/iyc6x2bws.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xbqeozfwf"/><path class="c_7e1653y"/><path class="m9c6yab2q"/><path class="mfr_vgb3m"/><path class="tlifknbtr"/><path class="iyc6x2bws"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rotate-ccw-square-duotone"} {...others} />);
}

export default Component;
