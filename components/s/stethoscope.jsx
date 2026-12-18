import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/adfgr2bxf.css';
import '../../css/m/mfo70kbrs.css';
import '../../css/p/pccn61coj.css';
import '../../css/k/k7wys6bwi.css';
import '../../css/h/hjf5fxbdl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="adfgr2bxf"/><path class="mfo70kbrs"/><path class="pccn61coj"/><path class="k7wys6bwi"/><path class="hjf5fxbdl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:stethoscope"} {...others} />);
}

export default Component;
