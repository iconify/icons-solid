import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/cwg-m77qa.css';
import '../../css/o/oxnito9xt.css';
import '../../css/l/l9kaugbeh.css';
import '../../css/h/havg4kbbe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="cwg-m77qa"/><path class="oxnito9xt"/></g><path class="l9kaugbeh"/><path class="havg4kbbe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:lovely-duotone"} {...others} />);
}

export default Component;
