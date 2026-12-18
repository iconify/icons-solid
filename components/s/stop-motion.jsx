import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dd-tssbeh.css';
import '../../css/u/u1wdi223a.css';
import '../../css/e/el06pdjsl.css';
import '../../css/l/lf940mbnz.css';
import '../../css/l/l37427s1s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="dd-tssbeh"/><path class="u1wdi223a"/><circle class="el06pdjsl"/><circle class="lf940mbnz"/><circle class="l37427s1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:stop-motion"} {...others} />);
}

export default Component;
