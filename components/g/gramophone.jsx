import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iqqikkbkm.css';
import '../../css/d/djtr6bbsd.css';
import '../../css/v/vt_v87b0w.css';
import '../../css/u/udl7pkb9w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="iqqikkbkm"/><path class="djtr6bbsd"/><rect class="vt_v87b0w"/><path class="udl7pkb9w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:gramophone"} {...others} />);
}

export default Component;
