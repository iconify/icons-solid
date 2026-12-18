import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qq81c711k.css';
import '../../css/z/zv24hurld.css';
import '../../css/m/m0dfav6ke.css';
import '../../css/q/qvcy8r_jg.css';
import '../../css/i/ide3kxfqo.css';
import '../../css/z/zm_qyhbuj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qq81c711k"/><path class="zv24hurld"/><path class="m0dfav6ke"/><path class="qvcy8r_jg"/><path class="ide3kxfqo"/><path class="zm_qyhbuj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:wardrobe"} {...others} />);
}

export default Component;
