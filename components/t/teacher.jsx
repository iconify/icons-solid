import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p9i65vbiq.css';
import '../../css/q/qs1k0sb1a.css';
import '../../css/v/vj66xeeqn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="p9i65vbiq"/><path class="qs1k0sb1a"/><rect class="vj66xeeqn"/><line x1="15" x2="18.75" y1="6.75" y2="6.75"/><line x1="10.25" x2="14.5" y1="15.25" y2="11"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:teacher"} {...others} />);
}

export default Component;
