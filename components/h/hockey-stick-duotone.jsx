import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/buwo1l_9e.css';
import '../../css/t/tszh4yb9k.css';
import '../../css/b/be4f2_y9c.css';
import '../../css/w/wsvxkzbmj.css';
import '../../css/u/uto7rzqcf.css';
import '../../css/q/qxtbfbc4o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="buwo1l_9e"/><path class="tszh4yb9k"/><path class="buwo1l_9e"/><path class="be4f2_y9c"/><path class="wsvxkzbmj"/><path class="uto7rzqcf"/><path class="qxtbfbc4o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hockey-stick-duotone"} {...others} />);
}

export default Component;
