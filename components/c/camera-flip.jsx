import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b_fqhibhp.css';
import '../../css/k/kgyrcub4x.css';
import '../../css/r/rf0q3sbzl.css';
import '../../css/b/b0rqnjnei.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b_fqhibhp"/><path class="kgyrcub4x"/><path class="rf0q3sbzl"/><path class="b0rqnjnei"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:camera-flip"} {...others} />);
}

export default Component;
