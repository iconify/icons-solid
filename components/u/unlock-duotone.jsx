import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mhgqvvb8t.css';
import '../../css/o/of0299brt.css';
import '../../css/r/r2vtw3bsa.css';
import '../../css/g/gjeqle22u.css';
import '../../css/q/q44sw8j6a.css';
import '../../css/d/dcvudyhsm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mhgqvvb8t"/><path class="of0299brt"/><path class="r2vtw3bsa"/></g><path class="gjeqle22u"/><path class="q44sw8j6a"/><path class="dcvudyhsm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:unlock-duotone"} {...others} />);
}

export default Component;
