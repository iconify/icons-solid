import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x_cpv7bca.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x_cpv7bca"/><line x1="7" x2="17" y1="20" y2="20"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:acacia-tree"} {...others} />);
}

export default Component;
