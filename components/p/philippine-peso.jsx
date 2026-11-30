import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/sxlwlmkmh.css';
import '../../css/m/m1mjigbsi.css';
import '../../css/n/nn06awcbb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="sxlwlmkmh"/><path class="m1mjigbsi"/><path class="nn06awcbb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:philippine-peso"} {...others} />);
}

export default Component;
