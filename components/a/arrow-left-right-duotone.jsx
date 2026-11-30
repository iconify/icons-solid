import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fhhxbmbyj.css';
import '../../css/b/bv75cmbci.css';
import '../../css/g/gycut_b8l.css';
import '../../css/h/h5ybfybta.css';
import '../../css/g/ghrc1mgmz.css';
import '../../css/v/vn6-di86m.css';
import '../../css/u/uahg1s4xh.css';
import '../../css/p/p58qol71k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fhhxbmbyj"/><path class="bv75cmbci"/><path class="gycut_b8l"/><path class="h5ybfybta"/><path class="ghrc1mgmz"/><path class="vn6-di86m"/><path class="uahg1s4xh"/><path class="p58qol71k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-left-right-duotone"} {...others} />);
}

export default Component;
