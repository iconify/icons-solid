import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mmcf9bcmp.css';
import '../../css/l/lxzgs7e4n.css';
import '../../css/c/cj573-bpz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mmcf9bcmp"/><path class="lxzgs7e4n"/><path class="cj573-bpz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:creative-commons-broken"} {...others} />);
}

export default Component;
