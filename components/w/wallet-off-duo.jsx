import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jqgteibel.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/krd7lqero.css';
import '../../css/h/hl8k4nb8s.css';
import '../../css/d/dmmyql_ml.css';
import '../../css/a/an85iukgj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jqgteibel secondary"/><g class="dt0cm9dhy primary"><path class="krd7lqero"/><path class="hl8k4nb8s"/><path class="dmmyql_ml"/><path class="an85iukgj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:wallet-off-duo"} {...others} />);
}

export default Component;
