import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rjzt535yu.css';
import '../../css/u/uny7bjb1m.css';
import '../../css/g/gskxdgb5q.css';
import '../../css/r/ru6drjb7l.css';
import '../../css/s/sheounb5o.css';
import '../../css/o/ohhq9y6ie.css';
import '../../css/a/agjl_6hxi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="rjzt535yu"/><path class="uny7bjb1m"/><path class="gskxdgb5q"/><path class="ru6drjb7l"/><path class="sheounb5o"/><path class="ohhq9y6ie"/><path class="agjl_6hxi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-playlist-outline"} {...others} />);
}

export default Component;
