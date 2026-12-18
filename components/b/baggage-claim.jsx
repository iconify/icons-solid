import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lmbmwja0c.css';
import '../../css/q/qk4dx8bph.css';
import '../../css/q/q0ux5g5ph.css';
import '../../css/r/ry56o7axb.css';
import '../../css/h/habun6bti.css';
import '../../css/t/t20xnhb1r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="lmbmwja0c"/><rect class="qk4dx8bph"/><path class="q0ux5g5ph"/><circle class="ry56o7axb"/><circle class="habun6bti"/><circle class="t20xnhb1r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:baggage-claim"} {...others} />);
}

export default Component;
