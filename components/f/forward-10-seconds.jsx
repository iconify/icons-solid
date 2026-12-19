import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e8xq3fwvy.css';
import '../../css/s/sm1rdbb1m.css';
import '../../css/d/dg33mi20g.css';
import '../../css/j/jlvwuwbyu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e8xq3fwvy"/><path class="sm1rdbb1m"/><path class="dg33mi20g"/><path class="jlvwuwbyu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:forward-10-seconds"} {...others} />);
}

export default Component;
