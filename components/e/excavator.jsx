import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fboqiqbwn.css';
import '../../css/e/e9tz1-bma.css';
import '../../css/l/lfyw26e0j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="fboqiqbwn"/><path class="e9tz1-bma"/><path class="lfyw26e0j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:excavator"} {...others} />);
}

export default Component;
