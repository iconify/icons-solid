import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/em00lgcqz.css';
import '../../css/i/iu0uzwp_x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="em00lgcqz"/><line x1="18.25" x2="18.25" y1="13.25" y2="14.75"/><path class="iu0uzwp_x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fingers-crossed"} {...others} />);
}

export default Component;
