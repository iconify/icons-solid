import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sfasu5bsq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="sfasu5bsq"/><line x1="6.5" x2="6.5" y1="8" y2="10.5"/><line x1="10" x2="10" y1="8" y2="12"/><line x1="13.5" x2="13.5" y1="8" y2="10.5"/><line x1="17" x2="17" y1="8" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ruler"} {...others} />);
}

export default Component;
