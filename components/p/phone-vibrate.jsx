import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/q4fai2bdi.css';
import '../../css/v/v0-tkrb9g.css';
import '../../css/u/utx85bcrr.css';
import '../../css/l/lu6i6tydz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="q4fai2bdi"/><path class="v0-tkrb9g"/><path class="utx85bcrr"/><path class="lu6i6tydz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:phone-vibrate"} {...others} />);
}

export default Component;
