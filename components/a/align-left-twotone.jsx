import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/ws0xsxd_z.css';
import '../../css/w/w_8z5o85t.css';
import '../../css/v/vi_w7lm8h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ws0xsxd_z"/><path class="w_8z5o85t"/><path class="vi_w7lm8h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-left-twotone"} {...others} />);
}

export default Component;
