import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vm6ei6gbi.css';
import '../../css/u/upu83lbfh.css';
import '../../css/i/iw372c3di.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vm6ei6gbi"/><circle class="upu83lbfh"/><path class="iw372c3di"/><line x1="7" x2="14" y1="7" y2="7"/><line x1="7" x2="12.5" y1="10.5" y2="10.5"/><line x1="7" x2="9.5" y1="14" y2="14"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:timesheet"} {...others} />);
}

export default Component;
