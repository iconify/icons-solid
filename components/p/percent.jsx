import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d9u03bx1c.css';
import '../../css/v/vpm8j5w2h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="18.5" x2="5.5" y1="5.5" y2="18.5"/><circle class="d9u03bx1c"/><circle class="vpm8j5w2h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:percent"} {...others} />);
}

export default Component;
