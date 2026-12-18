import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n2xha9bsb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n2xha9bsb"/><line x1="8.5" x2="15.5" y1="3.5" y2="3.5"/><line x1="12" x2="12" y1="3.5" y2="6.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:propeller-plane"} {...others} />);
}

export default Component;
