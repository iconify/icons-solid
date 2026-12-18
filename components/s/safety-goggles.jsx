import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x9nimhbxp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x9nimhbxp"/><line x1="8" x2="10" y1="12" y2="10"/><line x1="14" x2="16" y1="12" y2="10"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:safety-goggles"} {...others} />);
}

export default Component;
