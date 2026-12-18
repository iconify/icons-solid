import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qvosu0b2k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="qvosu0b2k"/><line x1="5" x2="19" y1="9.5" y2="9.5"/><line x1="8.5" x2="8.5" y1="5.25" y2="6.75"/><line x1="8.5" x2="8.5" y1="12.5" y2="15.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fridge"} {...others} />);
}

export default Component;
