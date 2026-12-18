import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rxyste3cf.css';
import '../../css/w/wd4nwzh_q.css';
import '../../css/b/bxxvh3bcx.css';
import '../../css/o/or46lvm3b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="rxyste3cf"/><rect class="wd4nwzh_q"/><rect class="bxxvh3bcx"/><line x1="12" x2="12" y1="8" y2="12"/><path class="or46lvm3b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:network"} {...others} />);
}

export default Component;
