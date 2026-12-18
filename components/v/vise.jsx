import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l3jnymb-m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l3jnymb-m"/><line x1="17" x2="20.5" y1="13" y2="13"/><line x1="20.5" x2="20.5" y1="9.5" y2="16.5"/><line x1="3.5" x2="17" y1="16" y2="16"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:vise"} {...others} />);
}

export default Component;
