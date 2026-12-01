import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/ups4h0krc.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e7ygwuj1h.css';
import '../../css/z/zd83vgbqc.css';
import '../../css/p/ptm4a3b-l.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary ups4h0krc"/><g class="dt0cm9dhy primary"><path class="e7ygwuj1h"/><path class="zd83vgbqc"/><path class="ptm4a3b-l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:columns-unbalanced-duo"} {...others} />);
}

export default Component;
