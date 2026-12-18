import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y5vfg4b0l.css';
import '../../css/n/nru0hz1lu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y5vfg4b0l"/><path class="nru0hz1lu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:issue-closed"} {...others} />);
}

export default Component;
