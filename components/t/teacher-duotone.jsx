import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/p/pmcq1g6ca.css';
import '../../css/m/m04oqhbcs.css';
import '../../css/s/sn1i92b6g.css';
import '../../css/i/i9ha-mbfx.css';
import '../../css/q/qklki_dki.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="pmcq1g6ca"/><path class="m04oqhbcs"/></g><path class="sn1i92b6g"/><path class="i9ha-mbfx"/><path class="qklki_dki"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:teacher-duotone"} {...others} />);
}

export default Component;
