import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/u/uqtzjglvq.css';
import '../../css/i/ismtj-pdy.css';
import '../../css/p/pr6tydnem.css';
import '../../css/e/e-ycsdbhc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="uqtzjglvq"/></g><path class="ismtj-pdy"/><path class="pr6tydnem"/><path class="e-ycsdbhc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:aave-aave-duotone"} {...others} />);
}

export default Component;
