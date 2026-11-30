import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/s/s4xap8u1f.css';
import '../../css/p/p6e9b_bel.css';
import '../../css/q/qv5ieebug.css';
import '../../css/a/akxsl_28y.css';
import '../../css/b/bo1p_bcxl.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGaRm4xdxO" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="s4xap8u1f"/></mask></defs><path class="p6e9b_bel"/><g mask="url(#SVGaRm4xdxO)"><path class="qv5ieebug"/></g><path class="akxsl_28y"/><path class="bo1p_bcxl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:jukebox"} {...others} />);
}

export default Component;
