import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n1-z3xl5w.css';
import '../../css/g/gqivrr8lt.css';
import '../../css/w/wwe_d6-ii.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n1-z3xl5w"/><circle class="gqivrr8lt"/><path class="wwe_d6-ii"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rocket"} {...others} />);
}

export default Component;
