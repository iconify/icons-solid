import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u4qnnrb5s.css';
import '../../css/w/w9-y7wb_f.css';
import '../../css/t/ts333bcry.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u4qnnrb5s"/><path class="w9-y7wb_f"/><path class="ts333bcry"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:camera-2"} {...others} />);
}

export default Component;
