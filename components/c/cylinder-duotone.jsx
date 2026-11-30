import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/k42me_bia.css';
import '../../css/a/apiw5qbyf.css';
import '../../css/l/lfr1rf0jq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="k42me_bia"/><path class="apiw5qbyf"/><path class="apiw5qbyf"/><path class="lfr1rf0jq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cylinder-duotone"} {...others} />);
}

export default Component;
