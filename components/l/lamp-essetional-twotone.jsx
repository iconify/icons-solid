import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zh7c7wbgu.css';
import '../../css/i/i_8ud-b8d.css';
import '../../css/c/cp_alsbmm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zh7c7wbgu"/><path class="i_8ud-b8d"/><path class="cp_alsbmm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lamp-essetional-twotone"} {...others} />);
}

export default Component;
