import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bfbpabb-e.css';
import '../../css/j/j1xvqcb0d.css';
import '../../css/g/gxm998r1w.css';
import '../../css/u/ug7yqr2ot.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bfbpabb-e"/><path class="j1xvqcb0d"/><path class="gxm998r1w"/><path class="ug7yqr2ot"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:container"} {...others} />);
}

export default Component;
