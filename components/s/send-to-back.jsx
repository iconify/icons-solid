import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/e/ey6rk3qbm.css';
import '../../css/z/zg5d0ub1s.css';
import '../../css/c/clk5k7cfm.css';
import '../../css/j/jraeqt6pe.css';
import '../../css/h/hcv1lmlbj.css';
import '../../css/f/f2csqcb1q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ey6rk3qbm"/><path class="wm-shine zg5d0ub1s"/><path class="clk5k7cfm wm-k"/><path class="jraeqt6pe wm-a"/><path class="hcv1lmlbj"/><path class="f2csqcb1q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:send-to-back"} {...others} />);
}

export default Component;
