import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/z/z14bigyem.css';
import '../../css/w/wtr2s9btk.css';
import '../../css/o/okqcl8h3m.css';
import '../../css/k/k6nj2fbya.css';
import '../../css/a/ae-e09b3w.css';
import '../../css/r/rkhcgsbdl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="z14bigyem"/><path class="wtr2s9btk"/><path class="okqcl8h3m"/><path class="k6nj2fbya"/><path class="ae-e09b3w"/><path class="rkhcgsbdl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:align-justify-duotone"} {...others} />);
}

export default Component;
