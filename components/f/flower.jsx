import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m7r56db9z.css';
import '../../css/z/z-ze1jbyb.css';
import '../../css/a/a3f3knoix.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m7r56db9z"/><circle class="z-ze1jbyb"/><line x1="12" x2="12" y1="13.75" y2="21"/><path class="a3f3knoix"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:flower"} {...others} />);
}

export default Component;
