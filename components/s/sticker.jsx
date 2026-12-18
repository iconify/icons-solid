import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/igxoohbhn.css';
import '../../css/m/m-eywzblb.css';
import '../../css/c/cwvmddbru.css';
import '../../css/e/etsai4vnm.css';
import '../../css/q/q9875fbpz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="igxoohbhn"/><path class="m-eywzblb"/><circle class="cwvmddbru"/><circle class="etsai4vnm"/><path class="q9875fbpz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sticker"} {...others} />);
}

export default Component;
