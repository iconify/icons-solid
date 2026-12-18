import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u5sg45bbs.css';
import '../../css/u/uidt7gbju.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u5sg45bbs"/><path class="uidt7gbju"/><line x1="12" x2="12" y1="17.5" y2="21"/><line x1="4" x2="20" y1="4" y2="20"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:mic-off"} {...others} />);
}

export default Component;
