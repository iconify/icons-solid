import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mwb06kwsz.css';
import '../../css/m/mg1-p8k2c.css';
import '../../css/p/p57ppx8_c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mwb06kwsz"/><path class="mg1-p8k2c"/><path class="p57ppx8_c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:villa"} {...others} />);
}

export default Component;
