import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gg8pz4bhc.css';
import '../../css/d/d79a7rn_w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gg8pz4bhc"/><path class="d79a7rn_w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:arrow-right-long"} {...others} />);
}

export default Component;
