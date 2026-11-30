import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c7d7l4bzo.css';
import '../../css/h/h5aasnoaq.css';
import '../../css/b/b4_cztb-h.css';
import '../../css/n/n6-iwybvt.css';
import '../../css/r/rtux7lbzf.css';
import '../../css/l/lf0e7sbly.css';
import '../../css/m/mozpx13vk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="c7d7l4bzo"/><path class="h5aasnoaq"/><path class="b4_cztb-h"/><path class="n6-iwybvt"/><path class="rtux7lbzf"/><path class="lf0e7sbly"/><path class="mozpx13vk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:image-off-duotone"} {...others} />);
}

export default Component;
