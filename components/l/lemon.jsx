import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xso1tub4y.css';
import '../../css/m/may8npbbg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xso1tub4y"/><path class="may8npbbg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lemon"} {...others} />);
}

export default Component;
