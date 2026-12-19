import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/v/vi2w-8bpg.css';
import '../../css/a/adm5quhcn.css';
import '../../css/s/s6utxy02y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><g class="n52mgrb1s"><path class="vi2w-8bpg"/><path class="adm5quhcn"/></g><path class="s6utxy02y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-twotone"} {...others} />);
}

export default Component;
