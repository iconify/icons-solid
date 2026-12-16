import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/g/goy_4nffs.css';
import '../../css/v/vk24e2b0a.css';
import '../../css/x/xlpyszrda.css';
import '../../css/a/a_-8_1b-v.css';
import '../../css/m/m1wyev29g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="goy_4nffs"/><path class="vk24e2b0a wm-shine"/><path class="wm-k xlpyszrda"/><path class="a_-8_1b-v wm-a"/><path class="m1wyev29g wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:binoculars"} {...others} />);
}

export default Component;
