import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t3jgky6yr.css';
import '../../css/x/xxa247fyc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="t3jgky6yr"/><path class="xxa247fyc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:toolbar"} {...others} />);
}

export default Component;
