import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pc8kxrbew.css';
import '../../css/g/gz1hrsqcf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pc8kxrbew"/><path class="gz1hrsqcf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:coffee-bean"} {...others} />);
}

export default Component;
