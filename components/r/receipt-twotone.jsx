import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/klpatrehb.css';
import '../../css/i/iwb-cqb_s.css';
import '../../css/g/g028aibbt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="klpatrehb"/><path class="iwb-cqb_s"/><path class="g028aibbt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:receipt-twotone"} {...others} />);
}

export default Component;
