import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/ce0e_ibdf.css';
import '../../css/i/ikirqmbyo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ce0e_ibdf"/><circle class="ikirqmbyo"/><line x1="9" x2="14" y1="12" y2="10"/><line x1="6.75" x2="16" y1="16.75" y2="14.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:party-hat"} {...others} />);
}

export default Component;
