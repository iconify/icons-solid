import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dtrddbbpc.css';
import '../../css/l/lbu921bpz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dtrddbbpc"/><path class="lbu921bpz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rotate-cw"} {...others} />);
}

export default Component;
