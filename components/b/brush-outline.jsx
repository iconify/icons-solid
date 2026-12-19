import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x6ed6ti7u.css';
import '../../css/e/em20r9yna.css';
import '../../css/m/mrl_-5bqm.css';
import '../../css/c/che6wnbyo.css';
import '../../css/q/qgqddojgz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="x6ed6ti7u"/><path class="em20r9yna"/><path class="mrl_-5bqm"/><path class="che6wnbyo"/><path class="qgqddojgz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:brush-outline"} {...others} />);
}

export default Component;
