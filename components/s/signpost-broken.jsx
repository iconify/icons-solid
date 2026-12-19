import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mnemm3jge.css';
import '../../css/m/mj3y5vv8z.css';
import '../../css/j/j15v8up9s.css';
import '../../css/x/x-21zwayg.css';
import '../../css/i/ick8o1b-y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mnemm3jge"/><path class="mj3y5vv8z"/><path class="j15v8up9s"/><path class="x-21zwayg"/><path class="ick8o1b-y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:signpost-broken"} {...others} />);
}

export default Component;
