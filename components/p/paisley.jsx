import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/m/mo2acwx1s.css';
import '../../css/b/btz3k8bew.css';
import '../../css/z/zqxvlhbtn.css';
import '../../css/x/xza-a8bvc.css';
import '../../css/p/pk8gsubfb.css';
import '../../css/v/vvk5r7b0s.css';
import '../../css/g/g7tecfbpx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="mo2acwx1s"/><path class="btz3k8bew"/><path class="wm-shine zqxvlhbtn"/><path class="wm-k xza-a8bvc"/><path class="pk8gsubfb wm-a"/><path class="vvk5r7b0s wm-s"/><path class="g7tecfbpx wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:paisley"} {...others} />);
}

export default Component;
