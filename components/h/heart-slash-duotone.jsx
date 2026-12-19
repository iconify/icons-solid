import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mv304unii.css';
import '../../css/r/r2yagf3xq.css';
import '../../css/m/m_yrrfx-e.css';
import '../../css/h/h2zk0rbpc.css';
import '../../css/n/nj5_1jday.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mv304unii"/><path class="r2yagf3xq"/></g><path class="m_yrrfx-e"/><path class="h2zk0rbpc"/><path class="nj5_1jday"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:heart-slash-duotone"} {...others} />);
}

export default Component;
