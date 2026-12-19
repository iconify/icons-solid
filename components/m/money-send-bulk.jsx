import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/b-jfa_l3f.css';
import '../../css/i/i2ol32bly.css';
import '../../css/b/b6xfebcrt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="b-jfa_l3f"/><path class="i2ol32bly"/><path class="b6xfebcrt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-send-bulk"} {...others} />);
}

export default Component;
