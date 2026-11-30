import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y8m2fyrdd.css';
import '../../css/u/uey5mlo9x.css';
import '../../css/k/k4gyyg8ma.css';
import '../../css/e/ecxxo23sq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="y8m2fyrdd"/><path class="uey5mlo9x"/><path class="k4gyyg8ma"/><path class="ecxxo23sq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:wifi"} {...others} />);
}

export default Component;
