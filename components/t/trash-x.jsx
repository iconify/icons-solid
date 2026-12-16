import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wk3yhmypy.css';
import '../../css/j/jggwte4dz.css';
import '../../css/f/fnqqe5b5e.css';
import '../../css/o/oavb46-pc.css';
import '../../css/v/vo6utbmks.css';
import '../../css/s/s0uyn-7lz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="wk3yhmypy"/><path class="jggwte4dz wm-shine"/><path class="fnqqe5b5e wm-k"/><path class="oavb46-pc wm-a"/><path class="vo6utbmks wm-s"/><path class="s0uyn-7lz wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:trash-x"} {...others} />);
}

export default Component;
