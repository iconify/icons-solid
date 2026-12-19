import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uny7bjb1m.css';
import '../../css/g/gskxdgb5q.css';
import '../../css/c/cdpxu3k1r.css';
import '../../css/r/rsljafb8t.css';
import '../../css/o/oxse27weh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="uny7bjb1m"/><path class="gskxdgb5q"/><path class="cdpxu3k1r"/><path class="rsljafb8t"/><path class="oxse27weh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-playlist-bold"} {...others} />);
}

export default Component;
