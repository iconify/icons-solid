import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/mth-a2b4p.css';
import '../../css/u/uul5lobil.css';
import '../../css/q/q9e5kygob.css';
import '../../css/k/kcuxw-eml.css';
import '../../css/h/h5cdxkjgp.css';
import '../../css/d/d5nzfgbub.css';
import '../../css/a/adx5rhbtw.css';
import '../../css/r/rw3rwou0u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="mth-a2b4p"/><path class="uul5lobil"/><path class="q9e5kygob"/><path class="kcuxw-eml"/></g><path class="h5cdxkjgp"/><path class="d5nzfgbub"/><path class="adx5rhbtw"/><path class="rw3rwou0u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-4-duotone"} {...others} />);
}

export default Component;
