import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nef60hbtf.css';
import '../../css/r/rv8h_86pb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nef60hbtf"/><path class="rv8h_86pb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-curve-up-left"} {...others} />);
}

export default Component;
