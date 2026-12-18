import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fdd4h_dxb.css';
import '../../css/k/k6_d5vzxa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="fdd4h_dxb"/><path class="k6_d5vzxa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mails"} {...others} />);
}

export default Component;
