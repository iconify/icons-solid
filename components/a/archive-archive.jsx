import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zvlr6tb5f.css';
import '../../css/f/f_lg2lbcd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zvlr6tb5f"/><path class="f_lg2lbcd"/><path class="f_lg2lbcd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:archive-archive"} {...others} />);
}

export default Component;
