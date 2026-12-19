import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nrailjb_u.css';
import '../../css/a/a1dl_1bsj.css';
import '../../css/t/t1xzlsbxc.css';
import '../../css/b/bk5rvp4fk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="nrailjb_u"/><path class="a1dl_1bsj"/><path class="t1xzlsbxc"/><path class="bk5rvp4fk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:menu-settings-outline"} {...others} />);
}

export default Component;
