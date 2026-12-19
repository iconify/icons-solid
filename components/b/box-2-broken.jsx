import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vi2w-8bpg.css';
import '../../css/a/adm5quhcn.css';
import '../../css/l/ly0ydeb9k.css';
import '../../css/p/pzeibwcxk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vi2w-8bpg"/><path class="adm5quhcn"/><path class="ly0ydeb9k"/><path class="pzeibwcxk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-2-broken"} {...others} />);
}

export default Component;
