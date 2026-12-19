import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gfx5g96tn.css';
import '../../css/x/xwu1u3b9r.css';
import '../../css/n/nipyd_was.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gfx5g96tn"/><path class="xwu1u3b9r"/><path class="nipyd_was"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-dashboard-bulk"} {...others} />);
}

export default Component;
