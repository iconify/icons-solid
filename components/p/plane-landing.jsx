import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/j/jmg48bweq.css';
import '../../css/d/dpcodgx8l.css';
import '../../css/e/ey45igotl.css';
import '../../css/r/rijp4jb6p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="jmg48bweq"/><path class="dpcodgx8l wm-shine"/><path class="ey45igotl wm-k"/><path class="rijp4jb6p wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:plane-landing"} {...others} />);
}

export default Component;
