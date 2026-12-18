import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ewe_n-bdo.css';
import '../../css/c/c7l5g74kr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ewe_n-bdo"/><path class="c7l5g74kr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:door-unlock"} {...others} />);
}

export default Component;
