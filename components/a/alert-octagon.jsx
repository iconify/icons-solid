import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/aovzhq1id.css';
import '../../css/u/u-h1a0bzr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="aovzhq1id"/><line x1="12" x2="12" y1="7.5" y2="12.5"/><circle class="u-h1a0bzr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:alert-octagon"} {...others} />);
}

export default Component;
