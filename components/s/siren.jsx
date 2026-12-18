import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/otz2sjbqr.css';
import '../../css/j/jqg29vjpq.css';
import '../../css/t/twty1ix1d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="otz2sjbqr"/><rect class="jqg29vjpq"/><path class="twty1ix1d"/><line x1="12" x2="12" y1="3" y2="5"/><line x1="4.64" x2="6.37" y1="8.75" y2="9.75"/><line x1="19.36" x2="17.63" y1="8.75" y2="9.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:siren"} {...others} />);
}

export default Component;
