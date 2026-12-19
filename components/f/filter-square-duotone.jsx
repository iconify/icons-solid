import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/v3p8sabck.css';
import '../../css/h/hl04z0alz.css';
import '../../css/e/et5xulbks.css';
import '../../css/g/g7faa2bnd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="v3p8sabck"/><path class="hl04z0alz"/></g><path class="et5xulbks"/><path class="g7faa2bnd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:filter-square-duotone"} {...others} />);
}

export default Component;
