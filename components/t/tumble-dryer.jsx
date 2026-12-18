import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r74nz77gr.css';
import '../../css/r/rbe8ewj1w.css';
import '../../css/m/mr9hcvq9v.css';
import '../../css/x/xagtfvstf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="r74nz77gr"/><line x1="4" x2="20" y1="7.25" y2="7.25"/><circle class="rbe8ewj1w"/><line x1="11" x2="16.5" y1="5" y2="5"/><circle class="mr9hcvq9v"/><path class="xagtfvstf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tumble-dryer"} {...others} />);
}

export default Component;
