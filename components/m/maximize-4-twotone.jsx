import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yotb8jb-c.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/z/zmiqs7bdv.css';
import '../../css/s/shus5ubbj.css';
import '../../css/x/xop619bww.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="yotb8jb-c"/><g class="n52mgrb1s"><path class="zmiqs7bdv"/><path class="shus5ubbj"/></g><path class="xop619bww"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-4-twotone"} {...others} />);
}

export default Component;
