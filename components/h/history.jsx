import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/km10ztgen.css';
import '../../css/i/igtvhybqk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="km10ztgen"/><path class="igtvhybqk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:history"} {...others} />);
}

export default Component;
