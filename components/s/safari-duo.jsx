import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/ngee8acte.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/flmw145rc.css';
import '../../css/f/fjq0pl70c.css';
import '../../css/e/egwplhi-f.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ngee8acte secondary"/><g class="dt0cm9dhy primary"><path class="flmw145rc"/><path class="fjq0pl70c"/><path class="egwplhi-f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:safari-duo"} {...others} />);
}

export default Component;
