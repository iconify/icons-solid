import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/r5lj-43kf.css';
import '../../css/k/k5em_ozfq.css';
import '../../css/o/odxlq8bmc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="r5lj-43kf wm-k"/><path class="k5em_ozfq wm-a"/><path class="odxlq8bmc wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:toran"} {...others} />);
}

export default Component;
