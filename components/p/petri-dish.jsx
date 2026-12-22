import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fxyn1lntg.css';
import '../../css/m/mmontacnh.css';
import '../../css/b/b90xlgd9p.css';
import '../../css/v/vgqpksb1m.css';
import '../../css/q/qzb_iccqw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="fxyn1lntg"/><path class="mmontacnh"/><path class="b90xlgd9p"/><path class="vgqpksb1m"/><path class="qzb_iccqw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:petri-dish"} {...others} />);
}

export default Component;
