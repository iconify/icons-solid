import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k5atdbc3g.css';
import '../../css/z/zljma76rf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k5atdbc3g"/><rect class="zljma76rf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cane"} {...others} />);
}

export default Component;
