import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wrszapybp.css';
import '../../css/f/f82ncbwbd.css';
import '../../css/o/oh3bfxbot.css';
import '../../css/i/i_p-tdbnq.css';
import '../../css/u/u96u05xtn.css';
import '../../css/u/uhylgybmb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wrszapybp"/><path class="f82ncbwbd"/><path class="oh3bfxbot"/><path class="i_p-tdbnq"/><path class="u96u05xtn"/><path class="uhylgybmb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrange-circle-2-broken"} {...others} />);
}

export default Component;
