import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mjhx_yb_c.css';
import '../../css/t/tg-2mab5f.css';
import '../../css/o/oi_dgv26o.css';
import '../../css/a/a92qz2b7n.css';
import '../../css/f/fjs06mb9z.css';
import '../../css/w/wasklubzj.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="mjhx_yb_c"/><path class="tg-2mab5f"/><path class="oi_dgv26o"/><path class="a92qz2b7n"/><path class="fjs06mb9z"/><path class="wasklubzj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"gcp:security-operations"} {...others} />);
}

export default Component;
