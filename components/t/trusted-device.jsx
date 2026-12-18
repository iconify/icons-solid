import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tyrrkob4j.css';
import '../../css/i/iqicbsbnd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="tyrrkob4j"/><line x1="2.5" x2="21.5" y1="19" y2="19"/><path class="iqicbsbnd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:trusted-device"} {...others} />);
}

export default Component;
