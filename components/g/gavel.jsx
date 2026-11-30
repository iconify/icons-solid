import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pesb89b7i.css';
import '../../css/l/lpvgtmbts.css';
import '../../css/a/aig6su53a.css';
import '../../css/q/q9cb5eypx.css';
import '../../css/z/zt6emqb5k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pesb89b7i"/><path class="lpvgtmbts"/><path class="aig6su53a"/><path class="q9cb5eypx"/><path class="zt6emqb5k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:gavel"} {...others} />);
}

export default Component;
