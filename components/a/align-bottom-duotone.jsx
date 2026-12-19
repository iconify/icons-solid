import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/r5dg0z1le.css';
import '../../css/a/apu2jyivv.css';
import '../../css/i/i4m82hbrv.css';
import '../../css/k/kafp_u-6e.css';
import '../../css/i/iio9c_bks.css';
import '../../css/x/x31ikrmdb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="r5dg0z1le"/><path class="apu2jyivv"/><path class="i4m82hbrv"/></g><path class="kafp_u-6e"/><path class="iio9c_bks"/><path class="x31ikrmdb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-bottom-duotone"} {...others} />);
}

export default Component;
