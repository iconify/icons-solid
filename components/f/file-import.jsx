import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wu76whbjj.css';
import '../../css/l/lcgbj077i.css';
import '../../css/u/uddcuobse.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wu76whbjj"/><path class="lcgbj077i"/><line x1="3" x2="13.5" y1="15" y2="15"/><path class="uddcuobse"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:file-import"} {...others} />);
}

export default Component;
