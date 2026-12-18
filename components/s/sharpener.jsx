import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/th125_48b.css';
import '../../css/t/tb-33syjm.css';
import '../../css/b/b7x_ohb9z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="th125_48b"/><path class="tb-33syjm"/><circle class="b7x_ohb9z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sharpener"} {...others} />);
}

export default Component;
