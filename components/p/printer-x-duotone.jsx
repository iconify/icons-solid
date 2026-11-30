import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v_ft1kelp.css';
import '../../css/h/h0rbfxbti.css';
import '../../css/b/blb04z4oc.css';
import '../../css/f/fwerpxkep.css';
import '../../css/o/o3atnpbme.css';
import '../../css/h/hjj_e2bvp.css';
import '../../css/d/dm9erwber.css';
import '../../css/f/f1gkwmk7u.css';
import '../../css/n/na9erwb9g.css';
import '../../css/n/ny1ap76hj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="v_ft1kelp"/><path class="h0rbfxbti"/><path class="blb04z4oc"/><path class="fwerpxkep"/><path class="o3atnpbme"/><path class="hjj_e2bvp"/><path class="dm9erwber"/><path class="f1gkwmk7u"/><path class="na9erwb9g"/><path class="ny1ap76hj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:printer-x-duotone"} {...others} />);
}

export default Component;
