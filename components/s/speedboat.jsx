import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tqcdqtssp.css';
import '../../css/t/tycno76xu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tqcdqtssp"/><path class="tycno76xu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:speedboat"} {...others} />);
}

export default Component;
