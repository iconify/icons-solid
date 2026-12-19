import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vrlh4gbvj.css';
import '../../css/i/ivabj7jhk.css';
import '../../css/e/efe4r7myc.css';
import '../../css/j/j2yjfnjgd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vrlh4gbvj"/><path class="ivabj7jhk"/><path class="efe4r7myc"/><path class="j2yjfnjgd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:airdrop"} {...others} />);
}

export default Component;
