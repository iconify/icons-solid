import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u37qdgq4u.css';
import '../../css/g/g5ifjzg0h.css';
import '../../css/y/yk0h6ib3o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="u37qdgq4u"/><line x1="6" x2="6" y1="9" y2="15"/><path class="g5ifjzg0h"/><rect class="yk0h6ib3o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:iso"} {...others} />);
}

export default Component;
