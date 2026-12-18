import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rxyste3cf.css';
import '../../css/w/wd4nwzh_q.css';
import '../../css/x/xtekmibey.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="rxyste3cf"/><rect class="wd4nwzh_q"/><line x1="12" x2="12" y1="8" y2="12"/><path class="xtekmibey"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:network-settings"} {...others} />);
}

export default Component;
