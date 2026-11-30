import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z5fu53b2j.css';
import '../../css/b/buon2iihn.css';
import '../../css/u/ua2i3cbpb.css';
import '../../css/n/nqnw98byf.css';
import '../../css/j/jah7fub5d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="z5fu53b2j"/><path class="buon2iihn"/><path class="ua2i3cbpb"/><path class="z5fu53b2j"/><path class="nqnw98byf"/><path class="jah7fub5d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:toolbox-duotone"} {...others} />);
}

export default Component;
