import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/op0erc01h.css';
import '../../css/r/rzil8mnpe.css';
import '../../css/s/s-ijl8b-g.css';
import '../../css/w/wvqc0slvz.css';
import '../../css/p/pwmtbbbgc.css';
import '../../css/c/cmsvzubck.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="op0erc01h"/><path class="rzil8mnpe"/><circle class="s-ijl8b-g"/><path class="wvqc0slvz"/><circle class="pwmtbbbgc"/><path class="cmsvzubck"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:watch-party"} {...others} />);
}

export default Component;
