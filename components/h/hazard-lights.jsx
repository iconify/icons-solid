import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/onsodzbcy.css';
import '../../css/q/qum46qb5v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="onsodzbcy"/><path class="qum46qb5v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hazard-lights"} {...others} />);
}

export default Component;
