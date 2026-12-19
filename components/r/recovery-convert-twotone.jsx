import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/en5vven0w.css';
import '../../css/z/zslkv2b1n.css';
import '../../css/d/dmnwtybho.css';
import '../../css/j/jkpt-f00q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="en5vven0w"/><path class="zslkv2b1n"/><path class="dmnwtybho"/><path class="jkpt-f00q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:recovery-convert-twotone"} {...others} />);
}

export default Component;
