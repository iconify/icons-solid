import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/v/vh43vm_tu.css';
import '../../css/b/b-4v7yb8w.css';
import '../../css/s/soyylab5s.css';
import '../../css/s/sbzjg4byo.css';
import '../../css/q/q-hwuobjz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="vh43vm_tu wm-deco"/><path class="b-4v7yb8w wm-deco"/><path class="soyylab5s wm-k"/><path class="sbzjg4byo wm-a"/><path class="q-hwuobjz wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:spray-can-blueprint"} {...others} />);
}

export default Component;
