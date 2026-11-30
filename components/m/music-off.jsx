import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/o/o2fmq3-ao.css';
import '../../css/m/mkbciztxg.css';
import '../../css/q/qz856cc4l.css';
import '../../css/v/v0udphddd.css';
import '../../css/j/j5tjbj7qv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGNpD6cblW" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="o2fmq3-ao"/></mask></defs><g mask="url(#SVGNpD6cblW)"><path class="mkbciztxg"/></g><g mask="url(#SVGNpD6cblW)"><path class="qz856cc4l"/></g><g mask="url(#SVGNpD6cblW)"><path class="v0udphddd"/></g><path class="j5tjbj7qv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:music-off"} {...others} />);
}

export default Component;
