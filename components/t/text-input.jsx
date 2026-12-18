import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/orc1t_aeo.css';
import '../../css/l/l6nznobhp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="orc1t_aeo"/><line x1="8.5" x2="8.5" y1="5" y2="19"/><path class="l6nznobhp"/><line x1="12.5" x2="17.5" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:text-input"} {...others} />);
}

export default Component;
