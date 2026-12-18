import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/s30ssfb9a.css';
import '../../css/i/i_tzylb-a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="s30ssfb9a"/><path class="i_tzylb-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mountain"} {...others} />);
}

export default Component;
