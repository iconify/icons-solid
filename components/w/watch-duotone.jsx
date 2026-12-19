import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/lttwebcdz.css';
import '../../css/c/cgcbw4b4n.css';
import '../../css/o/o3lghfbas.css';
import '../../css/l/ld6c-rbol.css';
import '../../css/m/mj2wfz1vw.css';
import '../../css/f/f-i3a9q9k.css';
import '../../css/w/wnn9vac4o.css';
import '../../css/w/ws3vzgblg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="lttwebcdz"/><path class="cgcbw4b4n"/><path class="o3lghfbas"/><path class="ld6c-rbol"/></g><path class="mj2wfz1vw"/><path class="f-i3a9q9k"/><path class="wnn9vac4o"/><path class="ws3vzgblg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:watch-duotone"} {...others} />);
}

export default Component;
