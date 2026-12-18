import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b45685p1d.css';
import '../../css/v/v-ism6bsv.css';
import '../../css/y/yhcdqpbuu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="b45685p1d"/><circle class="v-ism6bsv"/><line x1="12" x2="12" y1="13.25" y2="21"/><line x1="9" x2="15" y1="21" y2="21"/><circle class="yhcdqpbuu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:speed-camera"} {...others} />);
}

export default Component;
