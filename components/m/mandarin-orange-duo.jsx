import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kc2thfv1a.css';
import '../../css/p/p39lz-b4f.css';
import '../../css/t/tq9jqde3i.css';
import '../../css/s/s4fz-jb8j.css';
import '../../css/x/xm7c2vdzw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kc2thfv1a"/><path class="p39lz-b4f"/><path class="tq9jqde3i wm-shine"/><path class="s4fz-jb8j wm-a"/><path class="wm-a xm7c2vdzw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:mandarin-orange-duo"} {...others} />);
}

export default Component;
