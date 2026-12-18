import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e-n3tbcai.css';
import '../../css/p/pbt-lbf5t.css';
import '../../css/w/wh5elyvze.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e-n3tbcai"/><path class="pbt-lbf5t"/><path class="wh5elyvze"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:subscript"} {...others} />);
}

export default Component;
