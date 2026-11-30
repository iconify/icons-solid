import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pdrcwia4n.css';
import '../../css/b/bryyy1dlj.css';
import '../../css/w/wrfjs43gu.css';
import '../../css/v/vchotnr3m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="pdrcwia4n"/><path class="bryyy1dlj"/><path class="wrfjs43gu"/><path class="vchotnr3m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ampersand-duotone"} {...others} />);
}

export default Component;
