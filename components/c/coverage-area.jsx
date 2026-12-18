import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o-hi97bwd.css';
import '../../css/g/g815fxa4m.css';
import '../../css/l/lsa2fbbpv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o-hi97bwd"/><circle class="g815fxa4m"/><path class="lsa2fbbpv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:coverage-area"} {...others} />);
}

export default Component;
