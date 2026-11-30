import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/g/gq2vj8bts.css';
import '../../css/v/vacb_bclb.css';
import '../../css/v/vzo9kwb5v.css';
import '../../css/g/g8il54r6z.css';
import '../../css/a/a664i5b6y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="gq2vj8bts"/><path class="vacb_bclb"/><path class="vzo9kwb5v"/><path class="g8il54r6z"/><path class="a664i5b6y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:lasso-select-duotone"} {...others} />);
}

export default Component;
