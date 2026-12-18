import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ae2x3ldqu.css';
import '../../css/d/dgs-92b4v.css';
import '../../css/k/kxa4y4bmh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ae2x3ldqu"/><path class="dgs-92b4v"/><path class="kxa4y4bmh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:theater-masks"} {...others} />);
}

export default Component;
