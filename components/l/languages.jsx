import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/x3pnt6baf.css';
import '../../css/e/euisfixqa.css';
import '../../css/c/c5_3ncb9r.css';
import '../../css/f/flc5ap1yk.css';
import '../../css/e/ev2oxxbdg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="x3pnt6baf"/><path class="euisfixqa"/><path class="c5_3ncb9r"/><path class="flc5ap1yk"/><path class="ev2oxxbdg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:languages"} {...others} />);
}

export default Component;
