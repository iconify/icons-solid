import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/jq7f7by5x.css';
import '../../css/c/cw862bc_z.css';
import '../../css/w/w1o6p2bdx.css';
import '../../css/k/k_6hmqbwp.css';
import '../../css/j/j8bhcbcqs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="jq7f7by5x"/><path class="cw862bc_z"/><path class="w1o6p2bdx"/><path class="k_6hmqbwp"/><path class="j8bhcbcqs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:focus"} {...others} />);
}

export default Component;
