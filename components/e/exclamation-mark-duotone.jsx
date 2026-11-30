import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/ds82b8bqo.css';
import '../../css/t/ti6wvubrh.css';
import '../../css/h/hprujvbjf.css';
import '../../css/y/y8m2fyrdd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ds82b8bqo"/><path class="ti6wvubrh"/><path class="hprujvbjf"/><path class="y8m2fyrdd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:exclamation-mark-duotone"} {...others} />);
}

export default Component;
