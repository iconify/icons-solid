import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h1vqvkbur.css';
import '../../css/h/ha_gvac0t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h1vqvkbur"/><path class="ha_gvac0t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:token"} {...others} />);
}

export default Component;
