import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f78gu6bsz.css';
import '../../css/a/al488qtpb.css';
import '../../css/c/cctomfqxj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="f78gu6bsz"/><path class="al488qtpb"/><line x1="12" x2="12" y1="8" y2="4.5"/><path class="cctomfqxj"/><line x1="6" x2="18" y1="14.5" y2="14.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:soap-dispenser"} {...others} />);
}

export default Component;
