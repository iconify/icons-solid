import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w81326bvj.css';
import '../../css/a/awzns3nld.css';
import '../../css/h/hr6clxbmo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w81326bvj"/><path class="awzns3nld"/><path class="hr6clxbmo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:repost"} {...others} />);
}

export default Component;
