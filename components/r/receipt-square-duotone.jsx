import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mt7toubku.css';
import '../../css/i/iw-35jbot.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/r/rnc0wgbpi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mt7toubku"/><path class="iw-35jbot"/></g><path class="g7faa2bnd"/><path class="rnc0wgbpi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-square-duotone"} {...others} />);
}

export default Component;
