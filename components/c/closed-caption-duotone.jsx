import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/zict2q9lv.css';
import '../../css/l/lho04ezla.css';
import '../../css/j/je3usacka.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="zict2q9lv"/><path class="lho04ezla"/><path class="je3usacka"/><path class="zict2q9lv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:closed-caption-duotone"} {...others} />);
}

export default Component;
