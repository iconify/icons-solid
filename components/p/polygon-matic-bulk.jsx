import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v9zhc7b5u.css';
import '../../css/p/pyl6krfey.css';
import '../../css/j/jx1_ne05n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="v9zhc7b5u"/><path class="pyl6krfey"/><path class="jx1_ne05n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:polygon-matic-bulk"} {...others} />);
}

export default Component;
