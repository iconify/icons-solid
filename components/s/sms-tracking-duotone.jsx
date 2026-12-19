import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/catwbrjoh.css';
import '../../css/t/tykfx3bzl.css';
import '../../css/r/rbn6kkbvm.css';
import '../../css/q/qf0tfgbfx.css';
import '../../css/g/gy6rrrbuk.css';
import '../../css/k/k559gxvvf.css';
import '../../css/q/q-genjhdf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="catwbrjoh"/><path class="tykfx3bzl"/><path class="rbn6kkbvm"/></g><path class="qf0tfgbfx"/><path class="gy6rrrbuk"/><path class="k559gxvvf"/><path class="q-genjhdf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-tracking-duotone"} {...others} />);
}

export default Component;
