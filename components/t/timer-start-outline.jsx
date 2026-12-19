import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/hlu85ipeu.css';
import '../../css/m/mt_2fh6gf.css';
import '../../css/g/gskxdgb5q.css';
import '../../css/n/ngtkgebfq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="hlu85ipeu"/><path class="mt_2fh6gf"/><path class="gskxdgb5q"/><path class="ngtkgebfq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:timer-start-outline"} {...others} />);
}

export default Component;
