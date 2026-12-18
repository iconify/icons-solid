import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n2kilfbcj.css';
import '../../css/t/tdky_qbva.css';
import '../../css/a/app-98a8t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n2kilfbcj"/><circle class="tdky_qbva"/><path class="app-98a8t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cd-player"} {...others} />);
}

export default Component;
