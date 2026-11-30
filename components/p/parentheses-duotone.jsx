import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ad7-4flch.css';
import '../../css/i/i9fbc7nvh.css';
import '../../css/c/c348frpub.css';
import '../../css/f/f5ix_3boh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ad7-4flch"/><path class="i9fbc7nvh"/><path class="c348frpub"/><path class="f5ix_3boh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:parentheses-duotone"} {...others} />);
}

export default Component;
