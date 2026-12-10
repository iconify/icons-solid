import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v72wjjzip.css';
import '../../css/j/j8_xnntzf.css';
import '../../css/l/lldvcynzt.css';
import '../../css/i/i6gyrgb-l.css';
import '../../css/o/ohxlw9b4m.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="v72wjjzip"/><path class="j8_xnntzf"/><path class="lldvcynzt"/><path class="i6gyrgb-l"/><path class="ohxlw9b4m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:gb-1x1"} {...others} />);
}

export default Component;
