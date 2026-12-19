import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/my-0f5bhp.css';
import '../../css/u/us2n77fkt.css';
import '../../css/d/dlz1vsw1m.css';
import '../../css/p/plt3i3oco.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="my-0f5bhp"/><path class="us2n77fkt"/></g><path class="dlz1vsw1m"/><path class="plt3i3oco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:decred-dcr-duotone"} {...others} />);
}

export default Component;
