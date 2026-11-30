import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rxsysrofm.css';
import '../../css/t/tv_rb5uhr.css';
import '../../css/z/zs4nd3h-j.css';
import '../../css/e/e99hiubds.css';
import '../../css/t/t9aaxfbgn.css';
import '../../css/n/nbib5l08z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rxsysrofm"/><path class="tv_rb5uhr"/><path class="zs4nd3h-j"/><path class="e99hiubds"/><path class="t9aaxfbgn"/><path class="nbib5l08z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-up-line-duotone"} {...others} />);
}

export default Component;
