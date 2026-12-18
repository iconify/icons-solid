import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rt26gobkg.css';
import '../../css/u/uu41e_bhy.css';
import '../../css/m/mmt04wbxx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rt26gobkg"/><circle class="uu41e_bhy"/><path class="mmt04wbxx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:motocross"} {...others} />);
}

export default Component;
