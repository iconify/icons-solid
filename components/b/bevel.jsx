import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r02niacry.css';
import '../../css/a/ah0u0dwqu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r02niacry"/><rect class="ah0u0dwqu"/><line x1="5" x2="8" y1="5" y2="8"/><line x1="19" x2="16" y1="5" y2="8"/><line x1="19" x2="16" y1="19" y2="16"/><line x1="5" x2="8" y1="19" y2="16"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bevel"} {...others} />);
}

export default Component;
