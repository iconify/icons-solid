import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qephp7b-p.css';
import '../../css/e/evkfo2bbu.css';
import '../../css/c/c438ceftc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qephp7b-p"/><path class="evkfo2bbu"/><path class="c438ceftc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pin-filled"} {...others} />);
}

export default Component;
