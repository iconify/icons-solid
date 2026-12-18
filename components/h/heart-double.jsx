import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k-1v54ucv.css';
import '../../css/q/qtheaxway.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k-1v54ucv"/><path class="qtheaxway"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:heart-double"} {...others} />);
}

export default Component;
