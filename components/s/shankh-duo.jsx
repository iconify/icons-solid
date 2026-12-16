import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oqpnnqpwd.css';
import '../../css/b/bdu7wcc4t.css';
import '../../css/w/w9m-j3bhv.css';
import '../../css/b/b9sq96bhm.css';
import '../../css/o/orre0otpt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="oqpnnqpwd wm-k"/><path class="bdu7wcc4t wm-k"/><path class="w9m-j3bhv wm-k"/><path class="b9sq96bhm wm-a"/><path class="orre0otpt wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:shankh-duo"} {...others} />);
}

export default Component;
