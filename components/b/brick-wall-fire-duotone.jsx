import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fhbkb5b3z.css';
import '../../css/q/q8gdlx7-k.css';
import '../../css/n/nkyax6jge.css';
import '../../css/e/es6xu2b9v.css';
import '../../css/z/ziisoco9s.css';
import '../../css/h/hbxtwnu8b.css';
import '../../css/t/tv8fpliqa.css';
import '../../css/k/kr30rdb2a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fhbkb5b3z"/><path class="q8gdlx7-k"/><path class="nkyax6jge"/><path class="q8gdlx7-k"/><path class="es6xu2b9v"/><path class="ziisoco9s"/><path class="hbxtwnu8b"/><path class="tv8fpliqa"/><path class="kr30rdb2a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:brick-wall-fire-duotone"} {...others} />);
}

export default Component;
