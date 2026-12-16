import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/t/tcpyunb2z.css';
import '../../css/p/pb04j2hat.css';
import '../../css/w/wogp8y5zv.css';
import '../../css/l/l2sgdz81s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="tcpyunb2z wm-shadow"/><path class="pb04j2hat wm-shadow"/><path class="wogp8y5zv"/><path class="l2sgdz81s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:plane"} {...others} />);
}

export default Component;
