import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wrpzubbun.css';
import '../../css/h/h-el3xdlg.css';
import '../../css/f/fi3iq199y.css';
import '../../css/r/r3faxubne.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wrpzubbun"/><path class="h-el3xdlg"/><path class="fi3iq199y"/><path class="r3faxubne"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:library"} {...others} />);
}

export default Component;
