import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/m16zpsz_a.css';
import '../../css/q/qnj95gbwo.css';
import '../../css/q/qhm66fbwv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="m16zpsz_a"/><path class="qnj95gbwo"/><path class="qhm66fbwv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:security-key"} {...others} />);
}

export default Component;
