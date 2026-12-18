import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m7mz4tbyt.css';
import '../../css/q/qgq6hgwma.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="m7mz4tbyt"/><path class="qgq6hgwma"/><line x1="17.3" x2="18.36" y1="17.3" y2="18.36"/><line x1="12" x2="12" y1="19.5" y2="21"/><line x1="6.7" x2="5.64" y1="17.3" y2="18.36"/><line x1="4.5" x2="3" y1="12" y2="12"/><line x1="6.7" x2="5.64" y1="6.7" y2="5.64"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:eclipse"} {...others} />);
}

export default Component;
