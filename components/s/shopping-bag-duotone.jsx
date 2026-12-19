import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/rqtr00biy.css';
import '../../css/w/wtfbqjare.css';
import '../../css/m/mzyfti5kn.css';
import '../../css/b/b3vwznbcf.css';
import '../../css/i/i3ytmib2i.css';
import '../../css/w/whdrvopbo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="rqtr00biy"/><path class="wtfbqjare"/><path class="mzyfti5kn"/></g><path class="b3vwznbcf"/><path class="i3ytmib2i"/><path class="whdrvopbo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shopping-bag-duotone"} {...others} />);
}

export default Component;
