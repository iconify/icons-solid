import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c3xwf8bwm.css';
import '../../css/l/lcgbj077i.css';
import '../../css/n/nayyg8w2m.css';
import '../../css/d/dlc5ikr0t.css';
import '../../css/q/qa55a0bgj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c3xwf8bwm"/><path class="lcgbj077i"/><rect class="nayyg8w2m"/><line x1="12.25" x2="18.25" y1="12.75" y2="12.75"/><path class="dlc5ikr0t"/><path class="qa55a0bgj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:file-translate"} {...others} />);
}

export default Component;
