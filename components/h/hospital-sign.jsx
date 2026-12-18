import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nvbcx7boi.css';
import '../../css/p/pyut6abqv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="nvbcx7boi"/><path class="pyut6abqv"/><line x1="12" x2="12" y1="16" y2="21"/><line x1="9" x2="15" y1="21" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hospital-sign"} {...others} />);
}

export default Component;
