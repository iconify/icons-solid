import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dn9e6rbjs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dn9e6rbjs"/><line x1="20.75" x2="20.75" y1="12" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rope"} {...others} />);
}

export default Component;
