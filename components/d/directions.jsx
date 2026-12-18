import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/re0ayr6yj.css';
import '../../css/k/k8my1uyzk.css';
import '../../css/j/j0a7pdblt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="re0ayr6yj"/><path class="k8my1uyzk"/><path class="j0a7pdblt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:directions"} {...others} />);
}

export default Component;
