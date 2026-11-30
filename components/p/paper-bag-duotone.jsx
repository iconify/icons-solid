import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o0dqc9buy.css';
import '../../css/v/vjlwd2byl.css';
import '../../css/z/z2lxf4pjg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="o0dqc9buy"/><path class="vjlwd2byl"/><path class="z2lxf4pjg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:paper-bag-duotone"} {...others} />);
}

export default Component;
