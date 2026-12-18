import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ekhoxnyfu.css';
import '../../css/o/oxobxjbxr.css';
import '../../css/m/mvj9hxb9h.css';
import '../../css/c/czcw4rb5d.css';
import '../../css/f/fwzdnl9gs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ekhoxnyfu"/><circle class="oxobxjbxr"/><circle class="mvj9hxb9h"/><circle class="czcw4rb5d"/><path class="fwzdnl9gs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cookie-consent"} {...others} />);
}

export default Component;
