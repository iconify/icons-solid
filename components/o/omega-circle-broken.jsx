import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/csca1zbcm.css';
import '../../css/c/cj573-bpz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="csca1zbcm"/><path class="cj573-bpz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:omega-circle-broken"} {...others} />);
}

export default Component;
