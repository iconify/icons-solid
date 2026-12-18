import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/feo0iu1bl.css';
import '../../css/s/s7ohnhblw.css';
import '../../css/n/nspg68tbq.css';
import '../../css/t/t1zhfnb_q.css';
import '../../css/e/e9onpxb4g.css';
import '../../css/b/b5-ziqb9z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="feo0iu1bl"/><path class="s7ohnhblw"/><path class="nspg68tbq"/><path class="t1zhfnb_q"/><path class="e9onpxb4g"/><path class="b5-ziqb9z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:card-upload"} {...others} />);
}

export default Component;
