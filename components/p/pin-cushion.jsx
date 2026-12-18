import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m3340qbvp.css';
import '../../css/k/k6wtbtynl.css';
import '../../css/w/wxelw4qif.css';
import '../../css/s/s2__xs-ta.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m3340qbvp"/><rect class="k6wtbtynl"/><line x1="10.25" x2="8.5" y1="8.25" y2="4.75"/><circle class="wxelw4qif"/><line x1="14.25" x2="16.25" y1="8.5" y2="5"/><circle class="s2__xs-ta"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pin-cushion"} {...others} />);
}

export default Component;
