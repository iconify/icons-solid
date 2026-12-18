import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d_qik6irh.css';
import '../../css/j/jjq8ek0hf.css';
import '../../css/u/ucytbib7c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d_qik6irh"/><circle class="jjq8ek0hf"/><path class="ucytbib7c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lasso"} {...others} />);
}

export default Component;
