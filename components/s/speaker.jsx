import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/z/zsmtm9bgp.css';
import '../../css/q/q6synmocd.css';
import '../../css/y/y9l8t9bdu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="zsmtm9bgp"/><path class="q6synmocd"/><path class="y9l8t9bdu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:speaker"} {...others} />);
}

export default Component;
