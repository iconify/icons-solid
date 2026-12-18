import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c0s0g4bco.css';
import '../../css/j/jxlukvb3k.css';
import '../../css/c/c_bb2dbex.css';
import '../../css/u/u8-gi_b8l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c0s0g4bco"/><path class="jxlukvb3k"/><path class="c_bb2dbex"/><path class="u8-gi_b8l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bar-stool"} {...others} />);
}

export default Component;
