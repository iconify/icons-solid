import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cw1dnsbaa.css';
import '../../css/s/sl60t0j2f.css';
import '../../css/q/qufhu4tsn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cw1dnsbaa"/><path class="sl60t0j2f"/><path class="qufhu4tsn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:level-twotone"} {...others} />);
}

export default Component;
