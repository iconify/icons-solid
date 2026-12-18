import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d79a7rn_w.css';
import '../../css/h/hjnbe2b-e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d79a7rn_w"/><path class="hjnbe2b-e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:add-large"} {...others} />);
}

export default Component;
