import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mmgh7ud6i.css';
import '../../css/r/rc9sa_bfi.css';
import '../../css/n/n8mxx0bny.css';
import '../../css/l/l4fs5cnxh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mmgh7ud6i"/><path class="rc9sa_bfi"/><path class="n8mxx0bny"/><path class="l4fs5cnxh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:flash-bulk"} {...others} />);
}

export default Component;
