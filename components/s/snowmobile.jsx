import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/stc2s82zg.css';
import '../../css/q/qguw1rbba.css';
import '../../css/n/nw27fzzab.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="stc2s82zg"/><path class="qguw1rbba"/><line x1="17" x2="17" y1="16" y2="20.5"/><path class="nw27fzzab"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:snowmobile"} {...others} />);
}

export default Component;
