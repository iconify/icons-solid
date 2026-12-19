import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/us1ykq8yf.css';
import '../../css/j/ja0j-8b6r.css';
import '../../css/i/im3ia5vsf.css';
import '../../css/z/zbbd8hb7v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="us1ykq8yf"/><path class="ja0j-8b6r"/></g><path class="im3ia5vsf"/><path class="zbbd8hb7v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:verify-duotone"} {...others} />);
}

export default Component;
