import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/px6sjdbli.css';
import '../../css/d/d7fh15btu.css';
import '../../css/z/zlunheyok.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="px6sjdbli"/><path class="d7fh15btu"/><path class="zlunheyok"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:light-switch"} {...others} />);
}

export default Component;
