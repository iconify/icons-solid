import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ocx62sjbs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ocx62sjbs"/><line x1="5.83" x2="5.31" y1="19.31" y2="20.98"/><line x1="19.31" x2="20.98" y1="5.83" y2="5.31"/><line x1="9.64" x2="7.57" y1="12.88" y2="11.48"/><line x1="11.11" x2="9.34" y1="11.11" y2="9.34"/><line x1="12.88" x2="11.48" y1="9.64" y2="7.57"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sausage"} {...others} />);
}

export default Component;
