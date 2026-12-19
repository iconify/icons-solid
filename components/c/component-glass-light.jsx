import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fku0jmflq.css';
import '../../css/z/zi7l-bt0s.css';
import '../../css/f/f48r6gqvq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><linearGradient id="SVGG1ufqeCC" x1="0" x2="0" y1="0" y2="1"><stop class="fku0jmflq"/><stop offset="1" class="zi7l-bt0s"/></linearGradient><path id="SVGbEDzZc2M" class="f48r6gqvq"/></defs><use fill="url(#SVGG1ufqeCC)" href="#SVGbEDzZc2M"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon-color:component-glass-light"} {...others} />);
}

export default Component;
