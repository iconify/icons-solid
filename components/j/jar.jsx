import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/no1ofwbdw.css';
import '../../css/g/g-9w6l-1x.css';
import '../../css/s/stho8bcxp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="no1ofwbdw"/><rect class="g-9w6l-1x"/><rect class="stho8bcxp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:jar"} {...others} />);
}

export default Component;
