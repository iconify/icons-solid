import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ak3myu-wt.css';
import '../../css/p/pwzbg3bgl.css';
import '../../css/t/t5zfn0zyk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="4" x2="19.5" y1="5.5" y2="5.5"/><path class="ak3myu-wt"/><line x1="12" x2="12" y1="5.5" y2="21"/><line x1="7" x2="17" y1="12.5" y2="12.5"/><circle class="pwzbg3bgl"/><circle class="t5zfn0zyk"/><line x1="9" x2="15" y1="21" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:weather-vane"} {...others} />);
}

export default Component;
