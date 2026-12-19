import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ig0qezqdg.css';
import '../../css/f/f2pme4bgo.css';
import '../../css/h/haepsgd6f.css';
import '../../css/t/tsu5327sw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ig0qezqdg"/><path class="f2pme4bgo"/><path class="haepsgd6f"/><path class="tsu5327sw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:reserve-twotone"} {...others} />);
}

export default Component;
