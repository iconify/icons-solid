import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/otxocxbhy.css';
import '../../css/i/ivabj7jhk.css';
import '../../css/r/rzztwf_zz.css';
import '../../css/m/m8yn2mbzr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="otxocxbhy"/><path class="ivabj7jhk"/><path class="rzztwf_zz"/><path class="m8yn2mbzr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:airdrop-twotone"} {...others} />);
}

export default Component;
