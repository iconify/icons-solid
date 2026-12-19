import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/ny4ybqbzc.css';
import '../../css/l/lb33meb7q.css';
import '../../css/a/ahoy17bma.css';
import '../../css/s/s7u_8bx6d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ny4ybqbzc"/><path class="lb33meb7q"/><path class="ahoy17bma"/><path class="s7u_8bx6d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ranking-twotone"} {...others} />);
}

export default Component;
