import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/s/so7639bqv.css';
import '../../css/p/p6u14u35m.css';
import '../../css/f/fsr2z7bpd.css';
import '../../css/r/rgspmqbbc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="so7639bqv"/><path class="p6u14u35m"/><path class="fsr2z7bpd"/><path class="rgspmqbbc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-arrow-left-exit-duotone"} {...others} />);
}

export default Component;
