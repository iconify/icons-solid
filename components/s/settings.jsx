import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sx-_ebbnh.css';
import '../../css/b/bw3ps85mu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sx-_ebbnh"/><path class="bw3ps85mu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:settings"} {...others} />);
}

export default Component;
