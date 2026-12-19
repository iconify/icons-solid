import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zmiqs7bdv.css';
import '../../css/y/yotb8jb-c.css';
import '../../css/s/shus5ubbj.css';
import '../../css/x/xop619bww.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zmiqs7bdv"/><path class="yotb8jb-c"/><path class="shus5ubbj"/><path class="xop619bww"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-4"} {...others} />);
}

export default Component;
