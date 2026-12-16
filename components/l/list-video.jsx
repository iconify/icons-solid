import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/i60v_sbuu.css';
import '../../css/k/kbkenkbub.css';
import '../../css/w/wb4awdjrh.css';
import '../../css/c/c_c1bj-gw.css';
import '../../css/s/s1whu8b9g.css';
import '../../css/y/y4uxz-3py.css';
import '../../css/i/i7kn3tgvz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="i60v_sbuu wm-k"/><path class="kbkenkbub wm-k"/><path class="wb4awdjrh wm-k"/><path class="c_c1bj-gw wm-a"/><path class="s1whu8b9g wm-a"/><path class="wm-a y4uxz-3py"/><path class="i7kn3tgvz wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:list-video"} {...others} />);
}

export default Component;
