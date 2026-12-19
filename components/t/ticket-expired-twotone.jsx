import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pd8wmlbhv.css';
import '../../css/l/l8ow0k_az.css';
import '../../css/l/l8igiv9ps.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pd8wmlbhv"/><path class="l8ow0k_az"/><path class="l8igiv9ps"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-expired-twotone"} {...others} />);
}

export default Component;
