import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/es85b_b7a.css';
import '../../css/v/vsnlu_bvd.css';
import '../../css/e/et_t27bvj.css';
import '../../css/i/izdtt5sxa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="es85b_b7a"/><path class="vsnlu_bvd"/></g><path class="et_t27bvj"/><path class="izdtt5sxa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:polkadot-dot-duotone"} {...others} />);
}

export default Component;
