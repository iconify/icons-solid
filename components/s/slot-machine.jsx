import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tg5zftdoh.css';
import '../../css/n/ne1vyxsdk.css';
import '../../css/z/z20olk76q.css';
import '../../css/b/bj-i32cfk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tg5zftdoh"/><path class="ne1vyxsdk"/><line x1="2.75" x2="17.25" y1="16.5" y2="16.5"/><line x1="2.75" x2="17.25" y1="8" y2="8"/><path class="z20olk76q"/><circle class="bj-i32cfk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:slot-machine"} {...others} />);
}

export default Component;
