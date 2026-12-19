import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/k7o4iebcn.css';
import '../../css/f/f8_ncznuc.css';
import '../../css/p/p88stccyf.css';
import '../../css/f/fvijc2azd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="k7o4iebcn"/><path class="f8_ncznuc"/></g><path class="p88stccyf"/><path class="fvijc2azd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:rotate-left-grid-duotone"} {...others} />);
}

export default Component;
