import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rix5_bb0l.css';
import '../../css/u/uiu35ac4x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rix5_bb0l"/><path class="uiu35ac4x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wallet-link"} {...others} />);
}

export default Component;
