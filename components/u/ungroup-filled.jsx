import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kfhwi5bcu.css';
import '../../css/l/le_a11bwm.css';
import '../../css/t/t75gebmvb.css';
import '../../css/v/vaf3ib1pa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kfhwi5bcu"/><path class="le_a11bwm"/><path class="t75gebmvb"/><path class="vaf3ib1pa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ungroup-filled"} {...others} />);
}

export default Component;
