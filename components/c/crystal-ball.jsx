import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/t/tnjghlfdl.css';
import '../../css/t/tb2ulzyzs.css';
import '../../css/j/jzyn32byq.css';
import '../../css/p/pzm96f49x.css';
import '../../css/y/ynjzx3mfj.css';
import '../../css/g/g8n191bla.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="tnjghlfdl"/><path class="tb2ulzyzs wm-shine"/><path class="jzyn32byq wm-k"/><path class="pzm96f49x wm-a"/><path class="wm-s ynjzx3mfj"/><path class="g8n191bla wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:crystal-ball"} {...others} />);
}

export default Component;
