import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/lxus8sy4e.css';
import '../../css/o/o3qdsdb0h.css';
import '../../css/q/qum4wcbev.css';
import '../../css/g/g9evikqbj.css';
import '../../css/j/jy63c4pvm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="lxus8sy4e"/><path class="o3qdsdb0h"/></g><path class="qum4wcbev"/><path class="g9evikqbj"/><path class="jy63c4pvm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:tether-usdt-duotone"} {...others} />);
}

export default Component;
