import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cfps_pb4e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cfps_pb4e"/><line x1="9" x2="9" y1="3.25" y2="6.75"/><line x1="15" x2="15" y1="3.25" y2="6.75"/><line x1="9" x2="15" y1="11.5" y2="11.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dress"} {...others} />);
}

export default Component;
