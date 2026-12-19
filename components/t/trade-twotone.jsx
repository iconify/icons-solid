import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zsx3jqgti.css';
import '../../css/q/qsn4a2beh.css';
import '../../css/r/rcqq40hky.css';
import '../../css/f/f1rw0ppfr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zsx3jqgti"/><path class="qsn4a2beh"/><path class="rcqq40hky"/><path class="f1rw0ppfr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:trade-twotone"} {...others} />);
}

export default Component;
