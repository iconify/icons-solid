import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/l/l38_-n2aj.css';
import '../../css/u/uaijavbel.css';
import '../../css/v/v5jjwoqpj.css';
import '../../css/t/tfe341b8a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="l38_-n2aj"/><path class="uaijavbel"/><path class="v5jjwoqpj"/><path class="tfe341b8a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:password-check"} {...others} />);
}

export default Component;
