import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sqt57y1th.css';
import '../../css/d/dpqcsob2f.css';
import '../../css/d/d20s0p7uf.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="sqt57y1th"/><path class="dpqcsob2f"/><path class="d20s0p7uf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ee-4x3"} {...others} />);
}

export default Component;
