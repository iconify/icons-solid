import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m9hng_bei.css';
import '../../css/b/ba-xqzbas.css';
import '../../css/l/l7_50idya.css';
import '../../css/k/kegf_uqfr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="m9hng_bei"/><path class="ba-xqzbas"/><path class="l7_50idya"/><path class="kegf_uqfr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:detective"} {...others} />);
}

export default Component;
