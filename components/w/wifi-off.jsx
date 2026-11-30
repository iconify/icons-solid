import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/e/ejn9qlgxo.css';
import '../../css/z/zzbw80nge.css';
import '../../css/e/esrs6gbae.css';
import '../../css/o/ov3egc4gp.css';
import '../../css/t/t3bxpc1ys.css';
import '../../css/h/hrdw01c7m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGbuugcexr" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="ejn9qlgxo"/></mask></defs><g mask="url(#SVGbuugcexr)"><path class="zzbw80nge"/></g><g mask="url(#SVGbuugcexr)"><path class="esrs6gbae"/></g><g mask="url(#SVGbuugcexr)"><path class="ov3egc4gp"/></g><g mask="url(#SVGbuugcexr)"><path class="t3bxpc1ys"/></g><path class="hrdw01c7m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:wifi-off"} {...others} />);
}

export default Component;
