import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v-ddu-1ck.css';
import '../../css/c/czb17zbdq.css';
import '../../css/g/gonlx269r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v-ddu-1ck"/><circle class="czb17zbdq"/><path class="gonlx269r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:pickup-clock"} {...others} />);
}

export default Component;
