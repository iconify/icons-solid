import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bl_l48dcr.css';
import '../../css/g/gk08hab_e.css';
import '../../css/q/qev1a_bvi.css';
import '../../css/d/d3apw30bp.css';
import '../../css/j/jwr6cpbfu.css';
import '../../css/s/s9a0obbkl.css';
import '../../css/a/a0byf9bci.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g clip-rule="evenodd" class="bl_l48dcr"><path class="gk08hab_e"/><path class="qev1a_bvi"/><path class="d3apw30bp"/></g><path class="jwr6cpbfu"/><path class="s9a0obbkl"/><path class="a0byf9bci"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:twitch-duotone"} {...others} />);
}

export default Component;
