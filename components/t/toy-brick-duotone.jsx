import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qtzeldb8c.css';
import '../../css/j/j2ei2paef.css';
import '../../css/w/w95r68bxu.css';
import '../../css/t/tlsdr7tyi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qtzeldb8c"/><path class="j2ei2paef"/><path class="j2ei2paef"/><path class="w95r68bxu"/><path class="tlsdr7tyi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:toy-brick-duotone"} {...others} />);
}

export default Component;
