import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ole9nvbvj.css';
import '../../css/p/pug8hsa2n.css';
import '../../css/m/ms8a0mmit.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ole9nvbvj"/><circle class="pug8hsa2n"/><path class="ms8a0mmit"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:delivery-truck-off"} {...others} />);
}

export default Component;
