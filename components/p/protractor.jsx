import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b3b1m1byc.css';
import '../../css/v/v66t44b-l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b3b1m1byc"/><path class="v66t44b-l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:protractor"} {...others} />);
}

export default Component;
