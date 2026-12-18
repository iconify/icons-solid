import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ywqchkbzx.css';
import '../../css/r/rmixtsblo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ywqchkbzx"/><path class="rmixtsblo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:paper-stack"} {...others} />);
}

export default Component;
