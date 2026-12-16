import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tuzazmbcm.css';
import '../../css/f/fx9cfjeji.css';
import '../../css/b/bvb6slb_a.css';
import '../../css/i/iiczmpbjb.css';
import '../../css/j/jzelp3bjo.css';
import '../../css/d/d476elbnq.css';
import '../../css/b/bx8h04ari.css';
import '../../css/v/vg_58mb8g.css';
import '../../css/z/zhn_qgbzu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="tuzazmbcm wm-shadow"/><path class="fx9cfjeji wm-shadow"/><path class="bvb6slb_a"/><path class="iiczmpbjb"/><path class="jzelp3bjo"/><path class="d476elbnq"/><path class="bx8h04ari wm-shine"/><path class="vg_58mb8g wm-shine"/><path class="zhn_qgbzu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:undo-2"} {...others} />);
}

export default Component;
