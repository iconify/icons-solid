import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zzzhx8bvf.css';
import '../../css/j/jbzl1pb6d.css';
import '../../css/i/ixgsarvgk.css';
import '../../css/r/rp5tnubzi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zzzhx8bvf"/><path class="jbzl1pb6d"/><path class="ixgsarvgk"/><path class="rp5tnubzi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:trash-duotone"} {...others} />);
}

export default Component;
