import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lz_rr3bry.css';
import '../../css/x/xs98nzbgq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lz_rr3bry"/><path class="xs98nzbgq"/><line x1="6" x2="17.47" y1="15.5" y2="15.5"/><line x1="4.5" x2="19.5" y1="20.5" y2="20.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:microscope"} {...others} />);
}

export default Component;
