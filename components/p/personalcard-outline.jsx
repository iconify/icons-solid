import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t2asm5_5c.css';
import '../../css/c/c4-06jbcj.css';
import '../../css/r/r96k98b7d.css';
import '../../css/h/hr5p3dbau.css';
import '../../css/g/gknbqibxs.css';
import '../../css/y/yrtl-nrjt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="t2asm5_5c"/><path class="c4-06jbcj"/><path class="r96k98b7d"/><path class="hr5p3dbau"/><path class="gknbqibxs"/><path class="yrtl-nrjt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:personalcard-outline"} {...others} />);
}

export default Component;
