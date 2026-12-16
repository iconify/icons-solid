import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/l/l9u7kdndo.css';
import '../../css/z/zr_dgz6_f.css';
import '../../css/r/re97e2s8d.css';
import '../../css/p/p_u24-b7y.css';
import '../../css/v/vvx5zcbvx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="l9u7kdndo wm-shadow"/><path class="wm-shadow zr_dgz6_f"/><path class="re97e2s8d"/><path class="p_u24-b7y"/><path class="vvx5zcbvx wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:keyboard-off"} {...others} />);
}

export default Component;
