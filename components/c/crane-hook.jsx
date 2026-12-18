import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gg5nygb4b.css';
import '../../css/h/hhfxs4bgk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gg5nygb4b"/><circle class="hhfxs4bgk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:crane-hook"} {...others} />);
}

export default Component;
