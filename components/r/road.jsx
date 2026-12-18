import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fju2k2-gt.css';
import '../../css/p/pzrde-k3g.css';
import '../../css/k/kk46jdb9b.css';
import '../../css/n/n2fe_2twb.css';
import '../../css/j/jsy-xcody.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fju2k2-gt"/><path class="pzrde-k3g"/><path class="kk46jdb9b"/><path class="n2fe_2twb"/><path class="jsy-xcody"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:road"} {...others} />);
}

export default Component;
