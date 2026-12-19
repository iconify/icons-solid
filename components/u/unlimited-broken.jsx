import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dvnr58blb.css';
import '../../css/f/fwdp-oegk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dvnr58blb"/><path class="fwdp-oegk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:unlimited-broken"} {...others} />);
}

export default Component;
