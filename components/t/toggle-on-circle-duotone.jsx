import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/y8y_icbim.css';
import '../../css/i/iz1syqbpj.css';
import '../../css/c/cdeij_qbt.css';
import '../../css/k/k7fz9xs8a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="y8y_icbim"/><path class="iz1syqbpj"/></g><path class="cdeij_qbt"/><path class="k7fz9xs8a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:toggle-on-circle-duotone"} {...others} />);
}

export default Component;
