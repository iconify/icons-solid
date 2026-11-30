import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xezsxzbap.css';
import '../../css/c/cr754kd-c.css';
import '../../css/s/syxxx0vhy.css';
import '../../css/i/iwi7nuoxt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xezsxzbap"/><path class="cr754kd-c"/><path class="syxxx0vhy"/><path class="iwi7nuoxt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:option-duotone"} {...others} />);
}

export default Component;
