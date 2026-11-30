import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jboibccju.css';
import '../../css/u/uaijavbel.css';
import '../../css/v/v5jjwoqpj.css';
import '../../css/l/lx0_j7_2n.css';
import '../../css/y/y3ge-7brf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="jboibccju"/><path class="uaijavbel"/><path class="v5jjwoqpj"/><path class="lx0_j7_2n"/><path class="y3ge-7brf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:password"} {...others} />);
}

export default Component;
