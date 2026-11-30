import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k4ukyubjp.css';
import '../../css/v/v11ewjbes.css';
import '../../css/s/skzpazofm.css';
import '../../css/j/jvagqbjyq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="k4ukyubjp"/><path class="k4ukyubjp"/><path class="v11ewjbes"/><path class="skzpazofm"/><path class="jvagqbjyq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:coupon-duotone"} {...others} />);
}

export default Component;
