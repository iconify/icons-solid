import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l97hzrb6w.css';
import '../../css/s/srrnr5zyi.css';
import '../../css/h/hgmq58j-w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l97hzrb6w"/><circle class="srrnr5zyi"/><line x1="11.5" x2="18" y1="10.25" y2="10.25"/><path class="hgmq58j-w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:toast-check"} {...others} />);
}

export default Component;
