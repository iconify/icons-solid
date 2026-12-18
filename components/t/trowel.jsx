import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s8z5a1avz.css';
import '../../css/x/x-scfh0gm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s8z5a1avz"/><line x1="11.5" x2="13.44" y1="12.5" y2="10.56"/><path class="x-scfh0gm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:trowel"} {...others} />);
}

export default Component;
