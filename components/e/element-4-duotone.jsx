import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/qtqmdyb1i.css';
import '../../css/s/sg7l9qb5p.css';
import '../../css/p/pgw4pue5u.css';
import '../../css/p/puouljb1r.css';
import '../../css/c/crx4eabkj.css';
import '../../css/v/vqol6tbxl.css';
import '../../css/g/gk71_zjny.css';
import '../../css/c/c8vjq-bob.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="qtqmdyb1i"/><path class="sg7l9qb5p"/><path class="pgw4pue5u"/><path class="puouljb1r"/></g><path class="crx4eabkj"/><path class="vqol6tbxl"/><path class="gk71_zjny"/><path class="c8vjq-bob"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:element-4-duotone"} {...others} />);
}

export default Component;
