import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/niu5xehyq.css';
import '../../css/t/touien8ff.css';
import '../../css/r/rw6ho_bav.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="niu5xehyq"/><path class="touien8ff"/><path class="niu5xehyq"/><path class="rw6ho_bav"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:gem-duotone"} {...others} />);
}

export default Component;
