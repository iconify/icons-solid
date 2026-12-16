import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/w/wdp8jmt9z.css';
import '../../css/t/ts4aj9bwc.css';
import '../../css/m/mdy4b4m3c.css';
import '../../css/i/ixpiifdbb.css';
import '../../css/b/biwtv61yn.css';
import '../../css/t/ty7lm_byj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wdp8jmt9z wm-shadow"/><path class="ts4aj9bwc wm-shadow"/><path class="mdy4b4m3c"/><path class="ixpiifdbb"/><path class="biwtv61yn"/><path class="ty7lm_byj wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:mosque"} {...others} />);
}

export default Component;
