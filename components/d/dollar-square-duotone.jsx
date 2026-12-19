import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/v/vpd85dbob.css';
import '../../css/n/n7vvj6bwd.css';
import '../../css/f/fys3bibiq.css';
import '../../css/v/v2nmbtdke.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="vpd85dbob"/></g><path class="n7vvj6bwd"/><path class="fys3bibiq"/><path class="v2nmbtdke"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dollar-square-duotone"} {...others} />);
}

export default Component;
