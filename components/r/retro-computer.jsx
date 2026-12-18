import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k9253nbut.css';
import '../../css/x/xq__5nbhn.css';
import '../../css/x/xnuzy_bfu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="k9253nbut"/><rect class="xq__5nbhn"/><line x1="12.5" x2="16" y1="15.5" y2="15.5"/><path class="xnuzy_bfu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:retro-computer"} {...others} />);
}

export default Component;
