import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cy2g59b2y.css';
import '../../css/l/lkeio49yv.css';
import '../../css/h/h8w7s986h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cy2g59b2y"/><path class="lkeio49yv"/><path class="h8w7s986h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:link-2"} {...others} />);
}

export default Component;
