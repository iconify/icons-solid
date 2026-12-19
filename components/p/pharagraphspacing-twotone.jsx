import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hrj-_jxvv.css';
import '../../css/p/pga01nzer.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/l/l7bia5acn.css';
import '../../css/i/ihp367b4l.css';
import '../../css/k/khwcnpb2d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hrj-_jxvv"/><path class="pga01nzer"/><g class="n52mgrb1s"><path class="l7bia5acn"/><path class="ihp367b4l"/><path class="khwcnpb2d"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pharagraphspacing-twotone"} {...others} />);
}

export default Component;
