import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/txebiqbmg.css';
import '../../css/p/pkbburi8h.css';
import '../../css/e/ekelstbfk.css';
import '../../css/u/uwf23zb3h.css';
import '../../css/d/dhrobwv9w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="txebiqbmg"/><path class="pkbburi8h"/><path class="ekelstbfk"/><path class="uwf23zb3h"/><path class="dhrobwv9w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:messages-4-twotone"} {...others} />);
}

export default Component;
