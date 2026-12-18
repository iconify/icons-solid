import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l7etk_afd.css';
import '../../css/n/n9jy-rbgi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l7etk_afd"/><path class="n9jy-rbgi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:camera-settings"} {...others} />);
}

export default Component;
