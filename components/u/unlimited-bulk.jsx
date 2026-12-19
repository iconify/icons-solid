import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bagjn6nnq.css';
import '../../css/y/ylz5aut-d.css';
import '../../css/a/a_iqcq3nv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="bagjn6nnq"/><path class="ylz5aut-d"/><path class="a_iqcq3nv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:unlimited-bulk"} {...others} />);
}

export default Component;
