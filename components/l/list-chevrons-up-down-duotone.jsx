import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l1fj8ib-l.css';
import '../../css/y/yi4qk5bie.css';
import '../../css/i/i40wdrbpl.css';
import '../../css/o/o9xr1abzc.css';
import '../../css/f/fkeks3j_d.css';
import '../../css/q/q95wyyyjq.css';
import '../../css/t/t407ddc6o.css';
import '../../css/d/dcemxxfpc.css';
import '../../css/q/qjkiqmbiw.css';
import '../../css/o/ond5xdboh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="l1fj8ib-l"/><path class="yi4qk5bie"/><path class="i40wdrbpl"/><path class="o9xr1abzc"/><path class="fkeks3j_d"/><path class="q95wyyyjq"/><path class="t407ddc6o"/><path class="dcemxxfpc"/><path class="qjkiqmbiw"/><path class="ond5xdboh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:list-chevrons-up-down-duotone"} {...others} />);
}

export default Component;
