import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y00vtzbat.css';
import '../../css/n/ncfoqp6-g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y00vtzbat"/><path class="ncfoqp6-g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hand-heart"} {...others} />);
}

export default Component;
