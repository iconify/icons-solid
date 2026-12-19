import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pglv0okqw.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/h/h386iwsom.css';
import '../../css/w/wuyvu4bia.css';
import '../../css/q/q-7o_-z3a.css';
import '../../css/q/qzorpmbif.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pglv0okqw"/><g class="n52mgrb1s"><path class="h386iwsom"/><path class="wuyvu4bia"/><path class="q-7o_-z3a"/><path class="qzorpmbif"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mini-music-sqaure-twotone"} {...others} />);
}

export default Component;
