import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/askwk-jnh.css';
import '../../css/n/n9qi5cbfd.css';
import '../../css/q/qgvl4n81f.css';
import '../../css/d/dk3fxnw-i.css';
import '../../css/f/f-oz7qb0n.css';
import '../../css/i/i9xl76pqu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="askwk-jnh"/><path class="n9qi5cbfd wm-a"/><path class="qgvl4n81f wm-a"/><path class="dk3fxnw-i"/><path class="f-oz7qb0n wm-a"/><path class="i9xl76pqu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:caravan-duo"} {...others} />);
}

export default Component;
