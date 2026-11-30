import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qzsc5pbgr.css';
import '../../css/z/zmuljubko.css';
import '../../css/e/e68h271iz.css';
import '../../css/q/qsmc68b-w.css';
import '../../css/o/ogac021hk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qzsc5pbgr"/><path class="zmuljubko"/><path class="e68h271iz"/><path class="qsmc68b-w"/><path class="ogac021hk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sticky-note-plus-duotone"} {...others} />);
}

export default Component;
