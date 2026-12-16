import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/r/rzbacjbot.css';
import '../../css/y/ycyzqzbpu.css';
import '../../css/w/wpbe5j9ow.css';
import '../../css/f/fs1d2ebnn.css';
import '../../css/v/vg0jvdhsh.css';
import '../../css/d/d7s98fbol.css';
import '../../css/w/w5xwq3_4k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="rzbacjbot wm-shadow"/><path class="ycyzqzbpu"/><path class="wpbe5j9ow"/><path class="fs1d2ebnn"/><path class="vg0jvdhsh"/><path class="d7s98fbol wm-shine"/><path class="w5xwq3_4k wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:flower-2"} {...others} />);
}

export default Component;
