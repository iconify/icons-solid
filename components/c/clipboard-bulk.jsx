import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ul-spkhlj.css';
import '../../css/x/xjk7mj0_v.css';
import '../../css/z/zf2q8w-qb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ul-spkhlj"/><path class="xjk7mj0_v"/><path class="zf2q8w-qb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:clipboard-bulk"} {...others} />);
}

export default Component;
