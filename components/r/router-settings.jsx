import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u2v9_6qkn.css';
import '../../css/y/yu92n6b6n.css';
import '../../css/r/r4n3y-bnx.css';
import '../../css/y/yghwbpbka.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u2v9_6qkn"/><line x1="6" x2="4.75" y1="12.5" y2="6"/><path class="yu92n6b6n"/><circle class="r4n3y-bnx"/><path class="yghwbpbka"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:router-settings"} {...others} />);
}

export default Component;
