import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sqoy66bdt.css';
import '../../css/y/yqb0a6k_l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sqoy66bdt"/><path class="yqb0a6k_l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lotus"} {...others} />);
}

export default Component;
