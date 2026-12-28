import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/br3x5zbyh.css';
import '../../css/g/gdm08inoj.css';
import '../../css/b/b_oy9obbq.css';
import '../../css/n/nevmbvbkh.css';
import '../../css/l/lxel51bgr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="br3x5zbyh"/><path class="gdm08inoj"/><path class="b_oy9obbq"/><path class="nevmbvbkh"/><path class="lxel51bgr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:wristwatch"} {...others} />);
}

export default Component;
