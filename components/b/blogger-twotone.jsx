import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/h/h6awq0bic.css';
import '../../css/h/htkr_lbvu.css';
import '../../css/e/eb7zlqbai.css';
import '../../css/f/finqymbdi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="h6awq0bic"/><path class="htkr_lbvu"/><path class="eb7zlqbai"/><path class="finqymbdi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:blogger-twotone"} {...others} />);
}

export default Component;
