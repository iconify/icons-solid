import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/y/yqoqggbfn.css';
import '../../css/a/aymcy6h_w.css';
import '../../css/a/axbi7nr5s.css';
import '../../css/z/ziyodxbld.css';
import '../../css/p/pa-pbdb5a.css';
import '../../css/k/krgg0xhdq.css';
import '../../css/y/yx5a76bod.css';
import '../../css/e/e90n74bvw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="yqoqggbfn"/><path class="aymcy6h_w"/><path class="axbi7nr5s"/><path class="ziyodxbld"/><path class="pa-pbdb5a"/><path class="krgg0xhdq"/><path class="yx5a76bod"/><path class="e90n74bvw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:headphones"} {...others} />);
}

export default Component;
