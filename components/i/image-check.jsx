import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/nry8ibu7h.css';
import '../../css/e/egm1q9bet.css';
import '../../css/c/cjeufchxw.css';
import '../../css/t/tfe341b8a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="nry8ibu7h"/><path class="egm1q9bet"/><path class="cjeufchxw"/><path class="tfe341b8a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:image-check"} {...others} />);
}

export default Component;
