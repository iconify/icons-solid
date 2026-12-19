import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/lmq-1yb-a.css';
import '../../css/h/hl0i25bqi.css';
import '../../css/r/rh9cileug.css';
import '../../css/s/s01n04uax.css';
import '../../css/c/czskv-44q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="lmq-1yb-a"/><path class="hl0i25bqi"/><path class="rh9cileug"/></g><path class="s01n04uax"/><path class="czskv-44q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:call-incoming-duotone"} {...others} />);
}

export default Component;
