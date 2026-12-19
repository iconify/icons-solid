import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ihnkkflcd.css';
import '../../css/c/c80vp_yzx.css';
import '../../css/v/vi_w7lm8h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ihnkkflcd"/><path class="c80vp_yzx"/><path class="vi_w7lm8h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-left"} {...others} />);
}

export default Component;
