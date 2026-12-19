import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in1dviszv.css';
import '../../css/a/akaa9xbeh.css';
import '../../css/l/lvqylbckv.css';
import '../../css/v/vi8b0_bok.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/g/gcbf7mbvx.css';
import '../../css/t/tbbq2qbjc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="in1dviszv"><path class="akaa9xbeh"/><path class="lvqylbckv"/><path class="vi8b0_bok"/><g class="n52mgrb1s"><path class="gcbf7mbvx"/><path class="tbbq2qbjc"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:figma-twotone"} {...others} />);
}

export default Component;
