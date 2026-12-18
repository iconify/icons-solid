import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/o/oe2o_xbqc.css';
import '../../css/j/j3ics0bvk.css';
import '../../css/d/d51buq3ti.css';
import '../../css/y/ya147lbwz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="oe2o_xbqc"/><path class="j3ics0bvk"/><path class="d51buq3ti"/><path class="ya147lbwz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:emoji-sad"} {...others} />);
}

export default Component;
