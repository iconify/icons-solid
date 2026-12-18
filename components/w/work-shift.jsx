import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tyih-6brd.css';
import '../../css/g/g0vg_gb_v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="tyih-6brd"/><path class="g0vg_gb_v"/><line x1="6.89" x2="5.83" y1="18.36" y2="19.42"/><line x1="4.94" x2="3.55" y1="15.44" y2="16.02"/><line x1="4.25" x2="2.75" y1="12" y2="12"/><line x1="4.94" x2="3.55" y1="8.56" y2="7.98"/><line x1="6.89" x2="5.83" y1="5.64" y2="4.58"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:work-shift"} {...others} />);
}

export default Component;
