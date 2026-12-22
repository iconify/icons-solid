import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/o/ozd_bdysq.css';
import '../../css/d/dopc88b3b.css';
import '../../css/z/zv1ar6b5s.css';
import '../../css/p/pmd1uvbnu.css';
import '../../css/j/jcyi8ccqb.css';
import '../../css/j/jpeq-_byd.css';
import '../../css/h/htsi6ekho.css';
import '../../css/o/oxv0mk6ys.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ozd_bdysq"/><path class="dopc88b3b"/><path class="zv1ar6b5s"/><path class="pmd1uvbnu"/><path class="jcyi8ccqb"/><path class="jpeq-_byd"/><path class="htsi6ekho"/><path class="oxv0mk6ys"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:phone-missed"} {...others} />);
}

export default Component;
