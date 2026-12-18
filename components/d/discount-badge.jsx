import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/f/f3kq9cbwa.css';
import '../../css/h/heo64ib6p.css';
import '../../css/w/woyg1tegw.css';
import '../../css/z/zxn-7cw6s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="f3kq9cbwa"/><path class="heo64ib6p"/><path class="woyg1tegw"/><path class="zxn-7cw6s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:discount-badge"} {...others} />);
}

export default Component;
