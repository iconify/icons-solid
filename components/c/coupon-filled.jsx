import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/j4nji6aay.css';
import '../../css/v/v8wje3bvk.css';
import '../../css/k/k4ukyubjp.css';
import '../../css/v/v11ewjbes.css';
import '../../css/j/jvagqbjyq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGLXnqdbSl" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="j4nji6aay"/></mask><g mask="url(#SVGLXnqdbSl)"><path class="v8wje3bvk"/><path class="k4ukyubjp"/></g><path class="v11ewjbes"/><path class="jvagqbjyq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:coupon-filled"} {...others} />);
}

export default Component;
