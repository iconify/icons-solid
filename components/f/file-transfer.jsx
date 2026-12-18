import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r-rt0smax.css';
import '../../css/l/lcgbj077i.css';
import '../../css/p/pt5ulpbet.css';
import '../../css/t/tz3fl4bpe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r-rt0smax"/><path class="lcgbj077i"/><line x1="8" x2="16" y1="11.5" y2="11.5"/><path class="pt5ulpbet"/><line x1="16" x2="8" y1="16.5" y2="16.5"/><path class="tz3fl4bpe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:file-transfer"} {...others} />);
}

export default Component;
