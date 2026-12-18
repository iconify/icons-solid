import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/n02r1gj9d.css';
import '../../css/h/htshg9bxq.css';
import '../../css/i/id2kiabqm.css';
import '../../css/r/r-xbthhuu.css';
import '../../css/w/ww-29966v.css';
import '../../css/q/q4ts9tvek.css';
import '../../css/z/z1y_bb74x.css';
import '../../css/w/w7tma7pwj.css';
import '../../css/o/oze1nz_rz.css';
import '../../css/k/k5bvtoqwc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="n02r1gj9d"/><path class="htshg9bxq"/><path class="id2kiabqm"/><path class="r-xbthhuu"/><path class="ww-29966v"/><path class="q4ts9tvek"/><path class="z1y_bb74x"/><path class="w7tma7pwj"/><path class="oze1nz_rz"/><path class="k5bvtoqwc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:dial-pad"} {...others} />);
}

export default Component;
