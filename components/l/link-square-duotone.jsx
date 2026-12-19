import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/iw-35jbot.css';
import '../../css/b/bjivvzbhc.css';
import '../../css/i/iq4pe_bcf.css';
import '../../css/q/q9f40nbyc.css';
import '../../css/t/twodj633z.css';
import '../../css/g/g7faa2bnd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="iw-35jbot"/><path class="bjivvzbhc"/><path class="iq4pe_bcf"/></g><path class="q9f40nbyc"/><path class="twodj633z"/><path class="g7faa2bnd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:link-square-duotone"} {...others} />);
}

export default Component;
