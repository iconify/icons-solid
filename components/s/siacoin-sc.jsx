import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/v/vblsx40wk.css';
import '../../css/y/y8wwox74t.css';
import '../../css/w/w0gm11_fk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="vblsx40wk"/><path class="y8wwox74t"/><path class="w0gm11_fk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:siacoin-sc"} {...others} />);
}

export default Component;
