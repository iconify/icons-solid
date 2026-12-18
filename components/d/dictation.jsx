import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/avi6c_b-q.css';
import '../../css/o/og905pbke.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="avi6c_b-q"/><path class="og905pbke"/><line x1="7.25" x2="7.25" y1="14.5" y2="16"/><line x1="15" x2="20.5" y1="8" y2="8"/><line x1="15" x2="20.5" y1="12.5" y2="12.5"/><line x1="3.5" x2="20.5" y1="19.5" y2="19.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:dictation"} {...others} />);
}

export default Component;
