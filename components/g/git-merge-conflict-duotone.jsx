import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/b/b46sa4a8b.css';
import '../../css/i/i9vkbabus.css';
import '../../css/r/rt-_ciojp.css';
import '../../css/a/a-drc0bmd.css';
import '../../css/n/n73pbuwgr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="b46sa4a8b"/><path class="i9vkbabus"/><path class="rt-_ciojp"/><path class="a-drc0bmd"/><path class="n73pbuwgr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:git-merge-conflict-duotone"} {...others} />);
}

export default Component;
