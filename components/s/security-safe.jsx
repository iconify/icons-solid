import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qbk_57buw.css';
import '../../css/g/g6og2lb4m.css';
import '../../css/j/jrxwwdrxe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qbk_57buw"/><path class="g6og2lb4m"/><path class="jrxwwdrxe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:security-safe"} {...others} />);
}

export default Component;
