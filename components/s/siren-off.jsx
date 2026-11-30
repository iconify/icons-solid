import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/ohhz_s35v.css';
import '../../css/a/a1yuu9wxw.css';
import '../../css/q/qcpy3n9-w.css';
import '../../css/v/v1_zp0beh.css';
import '../../css/x/x1cy_lydb.css';
import '../../css/k/kuixnqlwj.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/i/ihhm16bkz.css';
import '../../css/b/bgfgg5bcr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ohhz_s35v"/><path class="a1yuu9wxw"/><path class="qcpy3n9-w"/><path class="v1_zp0beh"/><path class="x1cy_lydb"/><path class="kuixnqlwj"/><path class="sxs-rfblv"/><path class="ihhm16bkz"/><path class="bgfgg5bcr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:siren-off"} {...others} />);
}

export default Component;
