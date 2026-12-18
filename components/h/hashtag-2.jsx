import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hzgev99gu.css';
import '../../css/r/r5nusrbzj.css';
import '../../css/u/um6ohcotb.css';
import '../../css/u/u-gdg1bde.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hzgev99gu"/><path class="r5nusrbzj"/><path class="um6ohcotb"/><path class="u-gdg1bde"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:hashtag-2"} {...others} />);
}

export default Component;
