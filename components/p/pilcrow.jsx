import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/x-q8fzb4y.css';
import '../../css/z/zicpz4bhm.css';
import '../../css/z/z2jq2ibsk.css';
import '../../css/b/bakh08bzp.css';
import '../../css/i/i38_-zi2f.css';
import '../../css/l/lq5vl-bgj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="x-q8fzb4y"/><path class="zicpz4bhm"/><path class="z2jq2ibsk"/><path class="bakh08bzp"/><path class="i38_-zi2f"/><path class="lq5vl-bgj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:pilcrow"} {...others} />);
}

export default Component;
