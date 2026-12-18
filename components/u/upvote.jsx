import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uzdnxjd0j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uzdnxjd0j"/><line x1="6.5" x2="17.5" y1="20.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:upvote"} {...others} />);
}

export default Component;
