import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bbrz538ty.css';
import '../../css/y/y2o74thfq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bbrz538ty"/><path class="y2o74thfq"/><line x1="3" x2="21" y1="3" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:elevator-off"} {...others} />);
}

export default Component;
