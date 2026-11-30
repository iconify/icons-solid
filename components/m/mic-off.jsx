import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/e/ejn9qlgxo.css';
import '../../css/s/s_waowb3k.css';
import '../../css/k/kcoo1fbbd.css';
import '../../css/p/px7j7d3zc.css';
import '../../css/h/hrdw01c7m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGbuugcexr" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="ejn9qlgxo"/></mask></defs><g mask="url(#SVGbuugcexr)"><path class="s_waowb3k"/></g><g mask="url(#SVGbuugcexr)"><path class="kcoo1fbbd"/></g><g mask="url(#SVGbuugcexr)"><path class="px7j7d3zc"/></g><path class="hrdw01c7m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mic-off"} {...others} />);
}

export default Component;
