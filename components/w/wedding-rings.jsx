import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/ye75ecewi.css';
import '../../css/t/tiq2rsbgo.css';
import '../../css/y/ybbzr8bjs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ye75ecewi"/><circle class="tiq2rsbgo"/><path class="ybbzr8bjs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wedding-rings"} {...others} />);
}

export default Component;
