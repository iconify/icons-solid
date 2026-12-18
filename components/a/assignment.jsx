import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nxt32e1gw.css';
import '../../css/r/rdaas307z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="nxt32e1gw"/><line x1="11.5" x2="17" y1="7.5" y2="7.5"/><line x1="11.5" x2="17" y1="11" y2="11"/><path class="rdaas307z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:assignment"} {...others} />);
}

export default Component;
