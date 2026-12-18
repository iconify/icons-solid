import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/ro-otk7ml.css';
import '../../css/f/fqmonccmg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ro-otk7ml"/><rect class="fqmonccmg"/><line x1="6" x2="6" y1="7" y2="17"/><line x1="18" x2="18" y1="7" y2="17"/><line x1="9" x2="15" y1="10.5" y2="10.5"/><line x1="9" x2="13.5" y1="13.5" y2="13.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:scroll"} {...others} />);
}

export default Component;
