import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/iww45wbpv.css';
import '../../css/t/t8sucxblu.css';
import '../../css/b/b7mp4gbvd.css';
import '../../css/c/ctk3tkcop.css';
import '../../css/w/wb-dt8b4r.css';
import '../../css/x/xc_je6bwo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="iww45wbpv"/><path class="t8sucxblu"/><path class="b7mp4gbvd wm-shine"/><path class="ctk3tkcop wm-k"/><path class="wb-dt8b4r wm-a"/><path class="wm-deco xc_je6bwo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:calendar-heart"} {...others} />);
}

export default Component;
