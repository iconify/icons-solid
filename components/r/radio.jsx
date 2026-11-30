import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k3voltf9l.css';
import '../../css/s/s36ocdbwf.css';
import '../../css/v/vfjjivetc.css';
import '../../css/k/kc6ohme1m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="k3voltf9l"/><path class="s36ocdbwf"/><path class="vfjjivetc"/><path class="kc6ohme1m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:radio"} {...others} />);
}

export default Component;
