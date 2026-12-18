import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gy28wzbkg.css';
import '../../css/i/imusex3yi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="gy28wzbkg"/><path class="imusex3yi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:network-switch"} {...others} />);
}

export default Component;
