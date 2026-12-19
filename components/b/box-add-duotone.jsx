import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/gcvmejbpe.css';
import '../../css/m/mvc3ljb_p.css';
import '../../css/e/em1ysfbvt.css';
import '../../css/h/h4wkh6tdx.css';
import '../../css/t/t0gh_fbgs.css';
import '../../css/o/o9c2ebbwq.css';
import '../../css/s/s3w_yxb1f.css';
import '../../css/i/ityo8lbdk.css';
import '../../css/p/p7fz4lbuz.css';
import '../../css/j/jhfinibuy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="gcvmejbpe"/><path class="mvc3ljb_p"/><path class="em1ysfbvt"/><path class="h4wkh6tdx"/></g><path class="t0gh_fbgs"/><path class="o9c2ebbwq"/><path class="s3w_yxb1f"/><path class="ityo8lbdk"/><path class="p7fz4lbuz"/><path class="jhfinibuy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:box-add-duotone"} {...others} />);
}

export default Component;
