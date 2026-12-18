import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/ptbm5obhd.css';
import '../../css/k/k54ucac-m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ptbm5obhd"/><path class="k54ucac-m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:toolbar-settings"} {...others} />);
}

export default Component;
