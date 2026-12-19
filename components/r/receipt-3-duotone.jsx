import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/u1j1robpz.css';
import '../../css/r/rgmmx9b8y.css';
import '../../css/t/tkosc909l.css';
import '../../css/m/m85lygbha.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="u1j1robpz"/><path class="rgmmx9b8y"/></g><path class="tkosc909l"/><path class="m85lygbha"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-3-duotone"} {...others} />);
}

export default Component;
