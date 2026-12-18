import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/ln_fvllqs.css';
import '../../css/e/ehit5ybia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ln_fvllqs"/><path class="ehit5ybia"/><line x1="20.5" x2="20.5" y1="12.5" y2="19.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:security-camera"} {...others} />);
}

export default Component;
