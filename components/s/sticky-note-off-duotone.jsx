import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mwu88hboe.css';
import '../../css/z/zmuljubko.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/a/an4tzacky.css';
import '../../css/j/j20ig_gnv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mwu88hboe"/><path class="zmuljubko"/><path class="sxs-rfblv"/><path class="an4tzacky"/><path class="j20ig_gnv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sticky-note-off-duotone"} {...others} />);
}

export default Component;
