import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jl_262w_k.css';
import '../../css/q/qj84l2bao.css';
import '../../css/o/onvo77b9t.css';
import '../../css/s/sj8cw1bur.css';
import '../../css/k/k69kij22x.css';
import '../../css/u/ujjfq0bfy.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="jl_262w_k"/><path class="qj84l2bao"/><path class="onvo77b9t"/><path class="sj8cw1bur"/><g transform="matrix(8 0 0 8 -16 0)"><path class="k69kij22x"/><circle class="ujjfq0bfy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:na-4x3"} {...others} />);
}

export default Component;
