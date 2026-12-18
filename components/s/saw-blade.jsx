import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xd4bbablb.css';
import '../../css/o/ons53cb4g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xd4bbablb"/><circle class="ons53cb4g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:saw-blade"} {...others} />);
}

export default Component;
