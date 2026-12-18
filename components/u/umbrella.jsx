import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c7775kbcm.css';
import '../../css/s/smmy2nbhr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c7775kbcm"/><path class="smmy2nbhr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:umbrella"} {...others} />);
}

export default Component;
