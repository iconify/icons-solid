import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z479z2bpl.css';
import '../../css/v/vlbiucb4o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="z479z2bpl"/><circle class="vlbiucb4o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:foldable-phone"} {...others} />);
}

export default Component;
