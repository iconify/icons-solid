import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w33cskbxl.css';
import '../../css/y/y-8o8cc0a.css';
import '../../css/j/jfs6e6bcb.css';
import '../../css/m/mieitetne.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w33cskbxl"/><path class="y-8o8cc0a"/><rect class="jfs6e6bcb"/><path class="mieitetne"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ev-station-search"} {...others} />);
}

export default Component;
