import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/ubkgqvcuv.css';
import '../../css/s/s6k62ccqw.css';
import '../../css/q/q9aoh_ixq.css';
import '../../css/p/pl5k-bcgl.css';
import '../../css/q/qcbux5bbk.css';
import '../../css/s/slf4_pbiv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ubkgqvcuv"/><path class="s6k62ccqw"/></g><path class="q9aoh_ixq"/><path class="pl5k-bcgl"/><path class="qcbux5bbk"/><path class="slf4_pbiv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-lightning-duotone"} {...others} />);
}

export default Component;
