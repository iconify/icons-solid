import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/ga2yo8cda.css';
import '../../css/n/n8ztwvbpk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ga2yo8cda"/><path class="n8ztwvbpk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:clouds"} {...others} />);
}

export default Component;
