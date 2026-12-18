import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z2mx0qbqn.css';
import '../../css/l/l4jcr1bdv.css';
import '../../css/r/rko-1-18p.css';
import '../../css/w/w02qmxbvv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="z2mx0qbqn"/><circle class="l4jcr1bdv"/><circle class="rko-1-18p"/><circle class="w02qmxbvv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:soap-bar"} {...others} />);
}

export default Component;
