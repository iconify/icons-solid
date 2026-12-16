import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/b/bbuekyn5q.css';
import '../../css/k/kefjp09oc.css';
import '../../css/n/ng0mmonst.css';
import '../../css/k/kia_s6wbl.css';
import '../../css/v/v3fzttb9l.css';
import '../../css/z/z59j-ib0g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="bbuekyn5q wm-deco"/><path class="kefjp09oc wm-deco"/><path class="ng0mmonst wm-deco"/><path class="kia_s6wbl wm-k"/><path class="v3fzttb9l wm-a"/><path class="wm-s z59j-ib0g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:toggle-right-blueprint"} {...others} />);
}

export default Component;
