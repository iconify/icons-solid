import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l-ityoc2i.css';
import '../../css/h/hjtb5wyqw.css';
import '../../css/b/bogdjh21k.css';
import '../../css/n/natorxhie.css';
import '../../css/w/wf6tkabaf.css';
import '../../css/v/vkujtwbge.css';
import '../../css/e/eri3ifwmn.css';
import '../../css/v/v9-263bvf.css';
import '../../css/g/gyt9v7b_a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l-ityoc2i"/><path class="hjtb5wyqw"/><path class="bogdjh21k"/><path class="natorxhie"/><path class="wf6tkabaf"/><path class="vkujtwbge"/><path class="eri3ifwmn"/><path class="v9-263bvf"/><path class="gyt9v7b_a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:equalizer"} {...others} />);
}

export default Component;
