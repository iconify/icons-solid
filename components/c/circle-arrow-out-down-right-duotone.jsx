import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/iv34hpbqf.css';
import '../../css/s/sm1f0acmo.css';
import '../../css/i/ikue9ebiw.css';
import '../../css/r/ribw8dbrl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="iv34hpbqf"/><path class="sm1f0acmo"/><path class="ikue9ebiw"/><path class="ribw8dbrl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:circle-arrow-out-down-right-duotone"} {...others} />);
}

export default Component;
