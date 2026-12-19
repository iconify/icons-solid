import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/dc5vknbtb.css';
import '../../css/x/xnw7m8b2i.css';
import '../../css/l/lk6c1cc5t.css';
import '../../css/p/p_yv8rbhv.css';
import '../../css/j/j0rlzg7me.css';
import '../../css/o/o6nhadc2h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="dc5vknbtb"/><path class="xnw7m8b2i"/><path class="lk6c1cc5t"/></g><path class="p_yv8rbhv"/><path class="j0rlzg7me"/><path class="o6nhadc2h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-2-duotone"} {...others} />);
}

export default Component;
