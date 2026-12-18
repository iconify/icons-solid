import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w7c112b8z.css';
import '../../css/d/das74hqvz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="w7c112b8z"/><circle class="das74hqvz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:blend-mode"} {...others} />);
}

export default Component;
