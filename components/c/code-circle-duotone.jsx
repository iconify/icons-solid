import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/n/neazaobgv.css';
import '../../css/a/adgsvxlot.css';
import '../../css/x/xciqwh05j.css';
import '../../css/j/jxli33r0b.css';
import '../../css/q/qg2ztabrd.css';
import '../../css/b/bh1v72iad.css';
import '../../css/c/cb59spb9v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="neazaobgv"/><path class="adgsvxlot"/><path class="xciqwh05j"/></g><path class="jxli33r0b"/><path class="qg2ztabrd"/><path class="bh1v72iad"/><path class="cb59spb9v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:code-circle-duotone"} {...others} />);
}

export default Component;
