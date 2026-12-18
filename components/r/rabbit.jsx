import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/su1nv752y.css';
import '../../css/h/hmdo6kbhy.css';
import '../../css/e/eos9t2b9s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="su1nv752y"/><circle class="hmdo6kbhy"/><path class="eos9t2b9s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rabbit"} {...others} />);
}

export default Component;
