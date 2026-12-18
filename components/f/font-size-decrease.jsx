import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b8svtowiy.css';
import '../../css/g/gt763i1yr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b8svtowiy"/><line x1="5.5" x2="12.5" y1="15" y2="15"/><line x1="18.5" x2="18.5" y1="4.5" y2="13"/><path class="gt763i1yr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:font-size-decrease"} {...others} />);
}

export default Component;
