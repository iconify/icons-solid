import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qtu1syx7m.css';
import '../../css/f/fkhi-cu6v.css';
import '../../css/b/bw4q-nbhz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="qtu1syx7m"/><path class="fkhi-cu6v"/><line x1="3" x2="10.25" y1="12.5" y2="12.5"/><line x1="13.75" x2="21" y1="12.5" y2="12.5"/><rect class="bw4q-nbhz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:toolbox"} {...others} />);
}

export default Component;
