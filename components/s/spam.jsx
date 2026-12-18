import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/opf2ftc-o.css';
import '../../css/o/oiu844v5z.css';
import '../../css/e/emi4v8fmy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="opf2ftc-o"/><path class="oiu844v5z"/><circle class="emi4v8fmy"/><line x1="14.85" x2="20.15" y1="14.6" y2="19.9"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:spam"} {...others} />);
}

export default Component;
