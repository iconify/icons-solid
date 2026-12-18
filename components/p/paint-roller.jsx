import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qnqkidcxq.css';
import '../../css/c/c3te7g3_x.css';
import '../../css/l/l5tktsbof.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="qnqkidcxq"/><path class="c3te7g3_x"/><rect class="l5tktsbof"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:paint-roller"} {...others} />);
}

export default Component;
