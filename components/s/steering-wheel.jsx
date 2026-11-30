import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/efyxaubph.css';
import '../../css/f/fg4amlmzp.css';
import '../../css/q/qosvwmevn.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGg8q25cdc" clipPathUnits="userSpaceOnUse"><path class="efyxaubph"/></clipPath></defs><path class="fg4amlmzp"/><g clip-path="url(#SVGg8q25cdc)"><path class="qosvwmevn"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:steering-wheel"} {...others} />);
}

export default Component;
