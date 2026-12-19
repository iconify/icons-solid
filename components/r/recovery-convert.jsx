import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f5v0_v7rf.css';
import '../../css/z/zslkv2b1n.css';
import '../../css/r/r4jmg_7bi.css';
import '../../css/l/ll0mf6b8d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f5v0_v7rf"/><path class="zslkv2b1n"/><path class="r4jmg_7bi"/><path class="ll0mf6b8d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:recovery-convert"} {...others} />);
}

export default Component;
