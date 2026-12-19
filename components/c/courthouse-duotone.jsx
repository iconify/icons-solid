import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/fs5maibeq.css';
import '../../css/w/wb8zhpy2e.css';
import '../../css/h/h5cdxkjgp.css';
import '../../css/n/njbujib3p.css';
import '../../css/l/lxpn3uybt.css';
import '../../css/c/c_0k_yb6b.css';
import '../../css/v/vg7bmpb5x.css';
import '../../css/e/e9w9rhyrc.css';
import '../../css/r/rin487b8m.css';
import '../../css/a/a79-pgbgq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="fs5maibeq"/><path class="wb8zhpy2e"/></g><path class="h5cdxkjgp"/><path class="njbujib3p"/><path class="lxpn3uybt"/><path class="c_0k_yb6b"/><path class="vg7bmpb5x"/><path class="e9w9rhyrc"/><path class="rin487b8m"/><path class="a79-pgbgq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:courthouse-duotone"} {...others} />);
}

export default Component;
