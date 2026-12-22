import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/sfq3sibpa.css';
import '../../css/j/jl49cjl-v.css';
import '../../css/r/rtrbr9btp.css';
import '../../css/v/vz3a6l9pi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="sfq3sibpa"/><path class="jl49cjl-v"/><path class="rtrbr9btp"/><path class="vz3a6l9pi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:bell-dot"} {...others} />);
}

export default Component;
