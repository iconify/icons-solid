import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h31b90sxt.css';
import '../../css/l/llbk25bgt.css';
import '../../css/f/fpnog3b_n.css';
import '../../css/m/mrxd4zkdw.css';
import '../../css/a/awav_obyk.css';
import '../../css/h/hhtb_-bav.css';
import '../../css/g/gbx25-cqh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h31b90sxt"/><path class="llbk25bgt"/><path class="fpnog3b_n"/><path class="mrxd4zkdw"/><path class="awav_obyk"/><path class="hhtb_-bav"/><path class="gbx25-cqh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bezier"} {...others} />);
}

export default Component;
