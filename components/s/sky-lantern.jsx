import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/exwrc0-ch.css';
import '../../css/g/ggybgbyqx.css';
import '../../css/a/a-nm4oaua.css';
import '../../css/d/d4ecx2bnv.css';
import '../../css/h/hh9y6ebzd.css';
import '../../css/u/ucenzacgl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="exwrc0-ch"><path class="ggybgbyqx wm-shadow"/><path class="a-nm4oaua wm-shadow"/><path class="d4ecx2bnv wm-shadow"/><path class="hh9y6ebzd wm-k"/><path class="ucenzacgl wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:sky-lantern"} {...others} />);
}

export default Component;
