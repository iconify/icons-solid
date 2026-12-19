import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/haq1j0b5g.css';
import '../../css/y/yl4l6bbwo.css';
import '../../css/b/b4opcoitq.css';
import '../../css/n/nclnx2uph.css';
import '../../css/t/txbr_20_v.css';
import '../../css/o/o1877-ffx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="haq1j0b5g"/><path class="yl4l6bbwo"/><path class="b4opcoitq"/></g><path class="nclnx2uph"/><path class="txbr_20_v"/><path class="o1877-ffx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:repeate-one-duotone"} {...others} />);
}

export default Component;
