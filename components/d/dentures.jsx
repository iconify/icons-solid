import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t0pzkab0o.css';
import '../../css/z/zvjsm1cob.css';
import '../../css/s/sqyvj4dyh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t0pzkab0o"/><path class="zvjsm1cob"/><path class="sqyvj4dyh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dentures"} {...others} />);
}

export default Component;
