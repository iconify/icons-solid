import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bbzn6kb3j.css';
import '../../css/k/k56hmdbde.css';
import '../../css/q/q1ic_tb0f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bbzn6kb3j"/><path class="k56hmdbde"/><path class="q1ic_tb0f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mall"} {...others} />);
}

export default Component;
