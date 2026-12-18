import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tdxf1usut.css';
import '../../css/t/tnua3fb9t.css';
import '../../css/y/ya1p1d2um.css';
import '../../css/n/nwcioxr0g.css';
import '../../css/i/i29wlwm7w.css';
import '../../css/w/warjdsa_p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tdxf1usut"/><path class="tnua3fb9t"/><line x1="12.5" x2="18" y1="12" y2="12"/><path class="ya1p1d2um"/><circle class="nwcioxr0g"/><circle class="i29wlwm7w"/><circle class="warjdsa_p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:brain-circuit"} {...others} />);
}

export default Component;
