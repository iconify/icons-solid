import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/ksdo6_bvg.css';
import '../../css/o/o6mrfzcjb.css';
import '../../css/t/twsvgdh_s.css';
import '../../css/y/ywgrdj62v.css';
import '../../css/d/dtkjctbtf.css';
import '../../css/w/w2f697b8r.css';
import '../../css/x/x5xjcixar.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="ksdo6_bvg"/><circle class="o6mrfzcjb"/><circle class="twsvgdh_s"/><circle class="ywgrdj62v"/><line x1="7" x2="17" y1="10.25" y2="10.25"/><rect class="dtkjctbtf"/><path class="w2f697b8r"/><circle class="x5xjcixar"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tape-recorder"} {...others} />);
}

export default Component;
