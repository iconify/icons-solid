import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cw1dnsbaa.css';
import '../../css/c/cz71o7b5m.css';
import '../../css/w/wa_tvrb_t.css';
import '../../css/t/tnw7h1bra.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cw1dnsbaa"/><path class="cz71o7b5m"/><path class="wa_tvrb_t"/><path class="tnw7h1bra"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:level-broken"} {...others} />);
}

export default Component;
