import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n40eicc2w.css';
import '../../css/v/vyx3ms34h.css';
import '../../css/z/zjdc52bxa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="n40eicc2w wm-k"/><circle class="vyx3ms34h wm-k"/><path class="wm-a zjdc52bxa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:lasso"} {...others} />);
}

export default Component;
