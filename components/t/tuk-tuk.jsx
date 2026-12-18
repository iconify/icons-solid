import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/umkowes1b.css';
import '../../css/j/jl5136wsi.css';
import '../../css/m/mvj9hxb9h.css';
import '../../css/b/bbsmjpbni.css';
import '../../css/t/t__befb3a.css';
import '../../css/p/pesjcyt4x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="umkowes1b"/><path class="jl5136wsi"/><circle class="mvj9hxb9h"/><rect class="bbsmjpbni"/><rect class="t__befb3a"/><rect class="pesjcyt4x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tuk-tuk"} {...others} />);
}

export default Component;
