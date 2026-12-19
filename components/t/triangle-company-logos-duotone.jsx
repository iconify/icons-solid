import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/ublt9kb1d.css';
import '../../css/o/o4bzg1bsh.css';
import '../../css/e/e_z8tccin.css';
import '../../css/d/dez9ckbbu.css';
import '../../css/n/n5mlj0bja.css';
import '../../css/q/qhtk8-itj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ublt9kb1d"/><path class="o4bzg1bsh"/><path class="e_z8tccin"/></g><path class="dez9ckbbu"/><path class="n5mlj0bja"/><path class="qhtk8-itj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:triangle-company-logos-duotone"} {...others} />);
}

export default Component;
