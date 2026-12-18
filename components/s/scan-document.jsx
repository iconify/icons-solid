import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tnmxracry.css';
import '../../css/u/uw86u3beh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tnmxracry"/><rect class="uw86u3beh"/><line x1="5" x2="19" y1="12" y2="12"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:scan-document"} {...others} />);
}

export default Component;
