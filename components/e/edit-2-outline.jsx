import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xi3e4lolo.css';
import '../../css/b/bftp5ccbl.css';
import '../../css/z/zg0w87blo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xi3e4lolo"/><path class="bftp5ccbl"/><path class="zg0w87blo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:edit-2-outline"} {...others} />);
}

export default Component;
