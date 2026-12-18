import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cj4tkm-2y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="cj4tkm-2y"/><line x1="6.5" x2="6.5" y1="8" y2="13"/><line x1="17.5" x2="17.5" y1="8" y2="13"/><line x1="4" x2="20" y1="13" y2="13"/><line x1="7.5" x2="16.5" y1="13" y2="20.5"/><line x1="16.5" x2="7.5" y1="13" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:director-chair"} {...others} />);
}

export default Component;
