import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a18mbdcmr.css';
import '../../css/p/p2f7s88zd.css';
import '../../css/j/jxvmjz-7k.css';
import '../../css/l/lvdsfkimr.css';
import '../../css/o/obcs1cbgf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a18mbdcmr"/><path class="p2f7s88zd"/><path class="jxvmjz-7k"/><path class="lvdsfkimr"/><path class="obcs1cbgf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:microphone-2"} {...others} />);
}

export default Component;
