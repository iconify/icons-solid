import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l7_awsbok.css';
import '../../css/c/comjhipbu.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/q/q1hge8_pg.css';
import '../../css/c/cy6q_pbnj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="l7_awsbok"/><path class="comjhipbu"/><circle class="k5cuun4bu"/><path class="q1hge8_pg"/><circle class="cy6q_pbnj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:breadcrumb"} {...others} />);
}

export default Component;
