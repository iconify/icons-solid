import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/ma9s_4boo.css';
import '../../css/p/pe__pb5zk.css';
import '../../css/u/ugvkpz1ch.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ma9s_4boo"/><circle class="pe__pb5zk"/><line x1="9.5" x2="13.5" y1="14.5" y2="14.5"/><path class="ugvkpz1ch"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:external-drive"} {...others} />);
}

export default Component;
