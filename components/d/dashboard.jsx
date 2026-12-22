import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xnl6x4u8h.css';
import '../../css/q/qq160xb7o.css';
import '../../css/i/iw6t4g76m.css';
import '../../css/w/wbkkpkbfi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><rect class="xnl6x4u8h"/><rect class="qq160xb7o"/><rect class="iw6t4g76m"/><rect class="wbkkpkbfi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"struq:dashboard"} {...others} />);
}

export default Component;
