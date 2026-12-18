import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h3hn4gc3d.css';
import '../../css/m/mnisd0blk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h3hn4gc3d"/><path class="mnisd0blk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:firewood"} {...others} />);
}

export default Component;
