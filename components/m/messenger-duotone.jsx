import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/tgejtfbpj.css';
import '../../css/f/f9cijoe4k.css';
import '../../css/f/f7y95rfst.css';
import '../../css/w/w19wzrbus.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="tgejtfbpj"/><path class="f9cijoe4k"/></g><path class="f7y95rfst"/><path class="w19wzrbus"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:messenger-duotone"} {...others} />);
}

export default Component;
