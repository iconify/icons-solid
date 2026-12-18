import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hxxtk056v.css';
import '../../css/z/zkkmjm0ev.css';
import '../../css/y/y0btbbciq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hxxtk056v"/><path class="zkkmjm0ev"/><path class="y0btbbciq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:clipboard-import"} {...others} />);
}

export default Component;
