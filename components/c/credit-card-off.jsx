import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/min7h1r_u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="min7h1r_u"/><line x1="6" x2="9" y1="15" y2="15"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:credit-card-off"} {...others} />);
}

export default Component;
