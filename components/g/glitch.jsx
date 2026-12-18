import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/atm0hcbun.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="atm0hcbun"/><line x1="6.5" x2="17.5" y1="9" y2="9"/><line x1="6.5" x2="18.5" y1="14" y2="14"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:glitch"} {...others} />);
}

export default Component;
