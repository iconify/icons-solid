import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vf1rqeg4d.css';
import '../../css/p/pb8b9ebbo.css';
import '../../css/j/jputvaczj.css';
import '../../css/i/if9ep4pux.css';
import '../../css/v/vk9fntbcm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="vf1rqeg4d"/><path class="pb8b9ebbo"/><path class="jputvaczj"/><path class="if9ep4pux"/><path class="vk9fntbcm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:barcode"} {...others} />);
}

export default Component;
