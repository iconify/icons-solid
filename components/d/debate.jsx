import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gzf28abpz.css';
import '../../css/s/sjoqvebgh.css';
import '../../css/h/hdz1jouwe.css';
import '../../css/c/cpjetnbte.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="gzf28abpz"/><path class="sjoqvebgh"/><circle class="hdz1jouwe"/><path class="cpjetnbte"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:debate"} {...others} />);
}

export default Component;
