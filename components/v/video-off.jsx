import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/z/zb5lpdboz.css';
import '../../css/e/ejn9qlgxo.css';
import '../../css/g/gf2m5jjwe.css';
import '../../css/s/s3wze9b0x.css';
import '../../css/a/aapx8jbps.css';
import '../../css/h/hrdw01c7m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGgK4FQcdV" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="zb5lpdboz"/><path class="ejn9qlgxo"/></mask><mask id="SVGbuugcexr" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="ejn9qlgxo"/></mask></defs><g mask="url(#SVGgK4FQcdV)"><path class="gf2m5jjwe"/></g><g mask="url(#SVGgK4FQcdV)"><path class="s3wze9b0x"/></g><g mask="url(#SVGbuugcexr)"><path class="aapx8jbps"/></g><path class="hrdw01c7m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:video-off"} {...others} />);
}

export default Component;
