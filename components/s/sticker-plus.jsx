import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uru0ifjob.css';
import '../../css/c/cwvmddbru.css';
import '../../css/e/etsai4vnm.css';
import '../../css/p/pbtjjsa6d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uru0ifjob"/><circle class="cwvmddbru"/><circle class="etsai4vnm"/><path class="pbtjjsa6d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sticker-plus"} {...others} />);
}

export default Component;
