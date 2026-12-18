import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-aniil2e.css';
import '../../css/u/u8m1gc03m.css';
import '../../css/h/hbsoigg5f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r-aniil2e"/><rect class="u8m1gc03m"/><path class="hbsoigg5f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:lockdown"} {...others} />);
}

export default Component;
